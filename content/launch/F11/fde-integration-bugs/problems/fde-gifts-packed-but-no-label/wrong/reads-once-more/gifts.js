import { printLabel } from "./printer.js";
import { read, write } from "./store.js";

export async function note(no, field, by) {
  const gift = await read(no);
  if (!gift) return false;
  gift[field] = by;
  if (gift.paidBy && gift.packedBy && !gift.label) {
    gift.label = await printLabel(no, gift.to);
  }
  const now = await read(no);
  await write({ ...now, [field]: by, label: now.label ?? gift.label });
  return true;
}
