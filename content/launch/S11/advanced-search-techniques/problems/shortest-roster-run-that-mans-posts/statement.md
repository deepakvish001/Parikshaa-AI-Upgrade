A police station has a duty roster of `n` officers in a fixed order. Officer `i` has fitness `s_i`. Tonight `m` posts must be manned. Post `j` needs an officer with fitness **at least** `r_j`. One officer can man only one post.

The inspector wants to take **a block of consecutive officers from the roster** that can man all `m` posts at the same time. Officers in the block who get no post just wait.

**Find the length of the shortest such block and the position of its first officer.** If several shortest blocks exist, take the one that starts earliest. If no block works, print `-1`.

Write the function `shortestRun(s, r)` (in Python and C: `shortest_run`) that returns the length and the start, or only `-1`.
