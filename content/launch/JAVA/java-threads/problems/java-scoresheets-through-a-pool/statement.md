**Write the method `static int[] totals(ExecutorService pool, Sheet sheet, int t)`** that adds up `t` innings on a pool of three threads.

- For every innings `i` (from `0`) submit one `Callable<Integer>` to `pool`. It reads balls `0` to `sheet.size(i) - 1` in order with `sheet.ball(i, j)` and returns their sum.
- Return an array of length `t` with the totals **in innings order**.
- A sheet may be torn: `sheet.ball` then throws an `IllegalStateException`. That innings' total is `-1`; the others are counted as usual.

The given program makes and closes the pool. It prints your totals, then how many balls were read outside the pool (must be `0`).
