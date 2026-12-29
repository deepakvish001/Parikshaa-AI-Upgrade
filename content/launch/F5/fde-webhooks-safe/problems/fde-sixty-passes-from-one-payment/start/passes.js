// The printer at the pool. Each call prints one pass and gives its number.
export const passes = [];

export function printPass(flat) {
  passes.push(flat);
  return passes.length;
}
