The fair in Belapur has a walking game. There are `n` posts, and every walk starts at post `1`. From a post there is at most one path to a **left** post and at most one to a **right** post, and exactly one way leads from post `1` to any post. Post `i` shows `val[i]` points, which may be negative.

A walk goes down the paths and ends at an **end post**, a post with no path further on. Its score is the sum of the points of all its posts.

**List every walk from post `1` to an end post whose score is exactly `target`**, in left to right order: at every fork, all walks through the left post come before those through the right post.

Write the function `pathSum(n, val, left, right, target)` (in Python and C: `path_sum`). The arrays use indices `1..n`, and `0` means no post. Return the list of walks, each as the list of points from post `1` downwards. In C, write the points of all walks one after another into `flat`, the length of each walk into `len`, and return the number of walks.
