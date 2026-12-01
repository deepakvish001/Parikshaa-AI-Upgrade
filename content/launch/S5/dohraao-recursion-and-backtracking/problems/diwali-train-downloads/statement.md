Riya lives in the college hostel. Before the long train ride home for Diwali, she wants to download some episodes on the hostel Wi-Fi to watch on the way. Her data pack allows at most `W` bytes.

There are `n` episodes. Episode `i` has a size of `s_i` bytes and a fun score `f_i`. Riya wants the total fun of the episodes she downloads to be **at least `F`**, so that the 30-hour ride is not boring.

A **set** is any group of the episodes, from none of them to all `n`. Two sets are different if some episode is in one and not in the other. The order of downloading does not matter.

**Print how many sets have a total size of at most `W` bytes and a total fun of at least `F`.** If `F = 0`, the empty set (she downloads nothing) counts too.

For example, with `W = 5` and `F = 3` and the episodes `(6 bytes, fun 9)`, `(2 bytes, fun 1)`, `(3 bytes, fun 3)`, the first episode alone is already too big. Of the other sets, `{3rd}` (fun 3) and `{2nd, 3rd}` (5 bytes, fun 4) are good, so the answer is 2.

Write a recursive function `countSets(i, size, fun)` (in Python and C: `count_sets`). It decides episode `i`: pick it or skip it. `size` and `fun` are the totals of the episodes picked so far. A set that is already bigger than `W` can be dropped at once, because sizes only grow.

A size can be up to `10^9` bytes, so a total can pass `2147483647`. Use 64-bit numbers for the totals (`long long` in C++ and C, `long` in Java).
