import { setTimeout as wait } from "node:timers/promises";

// Sends one mail to a customer. Here it only writes a line in the log, after a short while.
export async function sendMail({ to, subject, text }) {
  if (!to || !subject || !text) throw new Error("A mail needs to, subject and text");
  await wait(40);
  console.log(`mail to ${to}: ${subject}`);
}
