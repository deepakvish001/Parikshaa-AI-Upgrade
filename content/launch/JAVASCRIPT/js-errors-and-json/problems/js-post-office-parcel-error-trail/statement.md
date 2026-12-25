A parcel passes through `k` counters of a post office, one inside the other: counter 1 hands it to counter 2, and so on. At counter `d` something happens: the work succeeds, the route fails (`RouteError`, a problem the post office expects), or the program has a bug (`TypeError`).

**Write two functions.**

`handOver(stage, run)` calls `run()` and returns its value. If `run()` throws a `RouteError` or an error made by an earlier `handOver`, it throws `new Error(stage + " failed", { cause: thatError })`. A `TypeError` is a bug: it must go up as **the very same object**.

`causeChain(err)` returns an array of strings: the `message` of `err`, then of its `cause`, and so on. If the last cause is not an `Error` but is not `undefined`, add `String(cause)` at the end. A cause of `0` or `""` still counts.

The program nests the calls and prints the result.
