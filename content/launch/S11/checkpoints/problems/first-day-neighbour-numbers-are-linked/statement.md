There are `n` customs posts, numbered `1` to `n`. At the start no two are joined. On day `i` (from 1 to `m`) a two-way tunnel opens between posts `a_i` and `b_i`, and it stays open. Two posts are **linked** when one can walk from one to the other through open tunnels, through any posts.

You get `q` questions `(l, r, k)`. **What is the first day at the end of which some `k` posts with consecutive numbers, all from `l` to `r`, are linked with each other?** That means posts `x, x+1, ..., x+k-1` with `l ≤ x` and `x+k-1 ≤ r`. Answer `0` if this is true before any tunnel opens, and `-1` if it never happens.

Write the function `firstDays(n, tunnels, questions)` (in Python and C: `first_days`) that returns one answer for each question.
