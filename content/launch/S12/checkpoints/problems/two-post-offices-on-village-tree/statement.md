There are `n` villages joined by `n − 1` roads so that there is exactly one route between any two villages. Village `i` sends `w_i` letters every day. For `i ≥ 2`, a road of `l_i` kilometres joins village `i` to village `p_i`, which has a smaller number.

The district will open **two post offices in two different villages**. Every village sends all its letters to whichever office is nearer. The daily cost is the sum over all villages of `w_i` times the distance to that office.

**Find the smallest possible daily cost.**

Write the function `cheapestTwo(n, w, parent, length)` (in Python and C: `cheapest_two`) that returns this cost.
