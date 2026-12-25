Behind a vegetable stall there are `n` crates. Some crates are stacked: crate `p[i]` lies **on top of** crate `i`, so crate `i` can be opened only after crate `p[i]` has been opened and sorted. `p[i] = 0` means nothing lies on it. Several crates can have the same crate on top of them: it is a wide crate that covers all of them.

Meena sorts one crate at a time, without breaks, starting at minute `0`. Crate `i` takes `t[i]` minutes. Its buyer comes at minute `d[i]`. The **delay** of a crate is how many minutes after `d[i]` it is finished, or `0` if it is finished in time.

**She chooses the order. Find the smallest possible value of the largest delay.**

Write the function `worstDelay(p, t, d)` (in Python and C: `worst_delay`).
