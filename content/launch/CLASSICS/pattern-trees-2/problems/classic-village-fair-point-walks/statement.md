List every path from the top of a binary tree to a leaf whose points add up to `target`. There are `n` posts, and every walk starts at post `1`. From a post there is at most one path to a **left** post and at most one to a **right** post. Post `i` shows `val[i]` points, which may be negative.

A walk ends at an **end post**, a post with no path further on. Its score is the sum of the points of all its posts.

**List every walk from post `1` to an end post whose score is exactly `target`**, left to right: at every fork, all walks through the left post come before those through the right post.

Write the function `pathSum(n, val, left, right, target)` (in Python and C: `path_sum`). The arrays use indices `1..n`, and `0` means no post. Return the list of walks, each as the list of points from post `1` downwards. In C, write the points of all walks one after another into `flat`, the length of each walk into `len`, and return the number of walks.
