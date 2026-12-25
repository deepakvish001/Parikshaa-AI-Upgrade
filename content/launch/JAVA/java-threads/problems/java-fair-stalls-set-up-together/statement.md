A harvest fair has `n` stalls, numbered `0` to `n-1`. A stall may need one other stall, its **parent**, to be set up first; then its value depends on the parent's value. A stall with parent `-1` needs nothing. A small crew of `p` workers does the work: a fixed thread pool.

**Write the method `static long[] setUp(ExecutorService pool, int[] parent, Stall stall) throws Exception`** in the class `Fair`. `stall.set(i, before)` sets up stall `i` and returns its value; `before` is the value of its parent, or `0` if it has none.

- Call `stall.set` exactly once for every stall, **on a pool thread**, and only after the parent's call has returned.
- Stalls that are ready must not wait for each other: if two stalls have no parent, both calls are made side by side.
- Return the array of values only when all stalls are done.
- The pool has only `p` threads, so it must never fill up with tasks that are waiting.

The interface `Stall` and the program around your method are written for you. It prints a message instead of the values if a rule is broken.
