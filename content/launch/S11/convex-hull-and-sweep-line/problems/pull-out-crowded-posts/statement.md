A survey team has fixed `n` posts, post `i` at `(x[i], y[i])`. Some of them stand too close to each other. Two posts may even stand at the same point.

The team may pull out **at most `k`** posts, and no post may be moved. After that, look at the two closest posts that remain.

**Choose the posts to pull out so that the distance between the two closest remaining posts is as large as possible. Print the square of that distance.** At least two posts always remain.

Write the function `widestGap(xs, ys, k)` (in Python and C: `widest_gap`) that returns this squared distance.
