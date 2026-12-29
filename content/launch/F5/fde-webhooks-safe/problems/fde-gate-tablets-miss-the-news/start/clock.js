// The clock begins on Monday, 28 Dec 2026, 09:00 in India. It moves only when somebody pauses.
let time = Date.parse("2026-12-28T09:00:00+05:30");
export const now = () => time;

export const pauses = [];
export async function pause(ms) {
  if (pauses.length === 50) throw new Error("50 pauses already: does this ever stop?");
  pauses.push(ms);
  time += ms;
}
