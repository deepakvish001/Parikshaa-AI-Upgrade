import { setTimeout as wait } from "node:timers/promises";

// The label printer of the blood bank. It prints one label at a time.
let busy = false;
const printed = [];
let paperCame = () => {};
let paper = process.env.PAPER === "out" ? new Promise((done) => (paperCame = done)) : Promise.resolve();

// Resolves when the label is printed. Without paper it waits until someone puts paper in.
export async function print(bag) {
  if (busy) throw new Error("The printer is busy");
  busy = true;
  try {
    await paper;
    await wait(15);
    if (!/^[A-Z]{2}-\d+$/.test(bag)) throw new Error(`No label for ${JSON.stringify(bag)}`);
    printed.push(bag);
  } finally {
    busy = false;
  }
}

export function putPaper() {
  paperCame();
}

// The labels so far. Waits up to 1.5 seconds until there are at least `count` of them.
export async function labels(count) {
  for (let i = 0; i < 150 && printed.length < count; i++) await wait(10);
  return printed;
}
