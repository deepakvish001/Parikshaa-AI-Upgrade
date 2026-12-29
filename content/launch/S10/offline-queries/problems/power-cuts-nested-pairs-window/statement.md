For each window, count the pairs of cuts inside it where one lies within the other.

There are `n` power cuts. Cut `i` starts at minute `s_i` and ends at minute `e_i`. No two cuts start at the same minute, and no two end at the same minute.

Cut `B` is **hidden inside** cut `A` when `s_A < s_B` and `e_B < e_A`.

A cut belongs to a window `L, R` when `L <= s_i` and `e_i <= R`.

**For each window, return the number of pairs `(A, B)` of its cuts where `B` is hidden inside `A`.**

Write the function `nestedPairs(starts, ends, ls, rs)` (in Python and C: `nested_pairs`) that returns one count for each window.
