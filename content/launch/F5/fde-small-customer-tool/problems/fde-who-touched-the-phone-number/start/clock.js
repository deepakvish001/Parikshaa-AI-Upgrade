// The time now, as it is kept: "2026-12-29T10:35:00.000Z". NOW in the environment sets it, for a trial.
export const now = () => process.env.NOW ?? new Date().toISOString();

// The same for people in India: "29 Dec 2026, 4:05 pm".
export function when(iso) {
  const d = new Date(Date.parse(iso) + 330 * 60_000);
  const month = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ")[d.getUTCMonth()];
  const [h, m] = [d.getUTCHours(), String(d.getUTCMinutes()).padStart(2, "0")];
  return `${d.getUTCDate()} ${month} ${d.getUTCFullYear()}, ${h % 12 || 12}:${m} ${h < 12 ? "am" : "pm"}`;
}
