import { redirect } from "next/navigation";
import Image from "next/image";
import { auth } from "@/auth";
import { Card, CardBody } from "@/components/ui/Card";
import { LoginForm } from "./LoginForm";

export default async function LoginPage() {
  const session = await auth();
  if (session?.user) redirect("/");

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-sm">
        <div className="mb-6 flex flex-col items-center gap-2 text-center">
          <Image
            src="/skybell-logo.png"
            alt="Skybell"
            width={1997}
            height={884}
            preload
            className="h-14 w-auto animate-welcome-logo"
          />
          <h1 className="text-xl font-semibold text-foreground animate-welcome-fade [animation-delay:150ms]">
            Skybell Site Tracker
          </h1>
          <p className="text-sm text-muted animate-welcome-fade [animation-delay:250ms]">
            Sign in to manage site inspections
          </p>
        </div>
        <Card className="animate-welcome-fade [animation-delay:350ms]">
          <CardBody>
            <LoginForm />
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
