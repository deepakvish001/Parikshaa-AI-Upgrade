import { setTimeout as wait } from "node:timers/promises";

export async function patiently(work, tries = 3) {
  for (let n = 1; ; n += 1) {
    try {
      return await work();
    } catch (error) {
      if (n === tries) throw error;
      console.error(`Try ${n}: ${error.message}`);
      await wait(20 * n);
    }
  }
}
