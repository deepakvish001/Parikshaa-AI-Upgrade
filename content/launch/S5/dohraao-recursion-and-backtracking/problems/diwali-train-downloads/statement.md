Count the sets of episodes with total size at most `W` and total fun at least `F`.

There are `n` episodes; episode `i` has size `s_i` bytes and fun score `f_i`. A **set** is any group, from none to all `n`. Sets differ if some episode is in one and not the other.

**Print how many sets have total size at most `W` bytes and total fun at least `F`.** If `F = 0`, the empty set counts too.

For example, `W = 5`, `F = 3`, episodes `(6 bytes, fun 9)`, `(2 bytes, fun 1)`, `(3 bytes, fun 3)`: `{3rd}` and `{2nd, 3rd}` (5 bytes, fun 4) are good, so 2.

Write recursive `countSets(i, size, fun)` (in Python and C: `count_sets`) that picks or skips episode `i`; `size` and `fun` are totals so far. A set already bigger than `W` can be dropped.

A size can be `10^9`, so totals can pass `2147483647`: use 64-bit numbers (`long long` in C++ and C, `long` in Java).
