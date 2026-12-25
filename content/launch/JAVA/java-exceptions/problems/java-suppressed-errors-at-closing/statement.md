At a railway crossing, `k` gates are opened for one train and closed again after it, the last opened first. A gate may jam while it closes, and the train may also have a problem. The station master wants **every** error, not only one.

**Write the class `Gate` and the method `run`.**

- `Gate` can be used in try-with-resources. `new Gate(number, jams, closed)` makes gate `number` (counted from 1). Closing it adds 1 to `closed[0]`, and if `jams` is true it then throws an `Exception` with the message `gate number`, such as `gate 2`.
- `static void run(boolean[] jams, boolean trainFails, int[] closed) throws Exception` opens gates 1 to `k`. When all are open, it throws `Exception("train")` if `trainFails` is true. Then all gates close.

The main error is the one that happened first. Every later one must be attached to it as **suppressed**, in the order it happened. The program around your code prints the main error and then the suppressed ones.
