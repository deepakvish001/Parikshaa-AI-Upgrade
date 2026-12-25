A survey map has `n` straight fences. Fence `i` joins the boundary posts `(x1[i], y1[i])` and `(x2[i], y2[i])`, with `x1[i] < x2[i]`. No two fences cross or touch.

North is the direction of growing `y`. The chief surveyor looks straight south from very far north. A point of a fence is **seen** if no other fence lies north of it at the same `x`.

**For each fence, find the total east-west length of its seen parts**, that is, the total length of the `x` ranges where it is the northernmost fence.

Write the function `seenLengths(x1, y1, x2, y2)` (in Python and C: `seen_lengths`) that returns the `n` lengths in the order of the fences. Every length is a whole number.
