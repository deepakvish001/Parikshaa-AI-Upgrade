A roster has `n` officers in a fixed order. Officer `i` has fitness `s_i`. There are `m` posts. Post `j` needs an officer with fitness **at least** `r_j`. One officer can man only one post.

**Find the shortest block of consecutive officers that can man all `m` posts at the same time.** Officers in the block who get no post just wait. Give its length and the position of its first officer. If several shortest blocks exist, take the one that starts earliest. If no block works, print `-1`.

Write the function `shortestRun(s, r)` (in Python and C: `shortest_run`) that returns the length and the start, or only `-1`.
