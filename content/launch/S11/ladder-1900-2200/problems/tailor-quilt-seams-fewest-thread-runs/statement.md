A tailor shop is making a wall hanging. Its seams join `n` points and form a **tree**: there is exactly one way along the seams between any two points. The seam that joins point `i` (for `i ≥ 2`) to point `p[i]` is `w[i]` centimetres long.

Every seam must be stitched **exactly once**. One thread stitches a path: a chain of seams, one after the other, that does not visit a point twice. A thread is `S` centimetres long, so the seams of its path may add up to at most `S`. A path cannot stop in the middle of a seam. Different threads may cross at a point.

**Find the smallest number of threads that stitch all the seams.**

Write the function `minThreads(n, S, p, w)` (in Python and C: `min_threads`) that returns this number.
