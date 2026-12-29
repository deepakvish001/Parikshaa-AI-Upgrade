Order `n` tasks, respecting which must come first, so that the largest delay is as small as possible.

Each task is opening and sorting a crate. Crate `p[i]` lies **on top of** crate `i`, so crate `i` can be opened only after crate `p[i]` has been sorted. `p[i] = 0` means nothing lies on it. Several crates can have the same crate on top of them.

One crate is sorted at a time, without breaks, starting at minute `0`. Crate `i` takes `t[i]` minutes and is due at minute `d[i]`. Its **delay** is how many minutes after `d[i]` it is finished, or `0` if it is finished in time.

**You choose the order. Return the smallest possible value of the largest delay.**

Write the function `worstDelay(p, t, d)` (in Python and C: `worst_delay`).
