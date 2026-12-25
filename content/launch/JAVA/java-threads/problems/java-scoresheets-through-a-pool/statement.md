A cricket league has `t` handwritten scoresheets, one for each innings. A pool of three helper threads must add them up.

**Write the method `static int[] totals(ExecutorService pool, Sheet sheet, int t)`.** For every innings `i` (from `0`) submit one `Callable<Integer>` to `pool`. It reads the balls `0` to `sheet.size(i) - 1` in order with `sheet.ball(i, j)` and returns their sum. Return an array of length `t` with the totals **in the order of the innings**.

A sheet may be torn: then `sheet.ball` throws an `IllegalStateException` at some ball. The total of that innings is `-1`; the other innings are counted as usual.

The program around your method makes and closes the pool. It prints your totals, and then how many balls were read by a thread outside the pool (this must be `0`).
