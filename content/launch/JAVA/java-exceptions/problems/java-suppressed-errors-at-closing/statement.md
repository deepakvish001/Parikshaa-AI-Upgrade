Write the class `Gate` and the method `run`: open `k` gates for a train and close them after it, last opened first, keeping **every** error.

- `Gate` works with try-with-resources. `new Gate(number, jams, closed)` makes gate `number` (from 1). Closing adds 1 to `closed[0]`, and if `jams` is true then throws an `Exception` with message `gate number`, such as `gate 2`.
- `static void run(boolean[] jams, boolean trainFails, int[] closed) throws Exception`: open gates 1 to `k`. When all are open, throw `Exception("train")` if `trainFails`. Then all gates close.

The main error is the one that happened first. Every later one is attached to it as **suppressed**, in order. The program prints the main error, then the suppressed ones.
