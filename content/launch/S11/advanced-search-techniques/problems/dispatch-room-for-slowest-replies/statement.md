There are `n` police stations on one long highway. Station `i` stands at kilometre `p_i`. You will build one dispatch room at an integer kilometre `x`. When the room calls station `i`, the reply takes `w_i * |x - p_i| + c_i` seconds.

On a bad night only the slow replies matter. The **score** of a place `x` is the sum of the `k` largest reply times at `x`.

**Find the integer `x` with the smallest score, and that score.** `x` may be any integer, also negative, and it may be at a station. If several places have the smallest score, take the smallest `x`.

Write the function `bestDispatch(n, k, p, w, c)` (in Python and C: `best_dispatch`) that returns `x` and the score.
