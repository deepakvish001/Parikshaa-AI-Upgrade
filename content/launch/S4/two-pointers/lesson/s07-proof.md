Two pointers checks at most n - 1 pairs out of n(n-1)/2. Why does it never walk past the right pair?

Say a pair exists at positions `p < q`, with `a[p] + a[q] = target`. At the start, `l = 0` and `r = n - 1`, so `l ≤ p` and `r ≥ q`. The pointers only move inward, so one of them reaches its spot first.

**Case 1: `l` reaches `p` while `r ≥ q`.** The sum is `a[p] + a[r]`. The array is sorted and `r ≥ q`, so `a[r] ≥ a[q]`. So the sum is at least the target. If it is bigger, the code moves `r` left and leaves `l` at `p`. This repeats until `r` comes down to `q`, where the sum is exactly the target.

**Case 2: `r` reaches `q` while `l ≤ p`.** This is the mirror image. Now the sum is at most the target, so the code moves `l` right until it reaches `p`.

So `l` never jumps past `p`, and `r` never jumps past `q`. The pair is always found.

A picture helps. Write all sums in an n × n table, with row `l` and column `r`. Sums grow to the right and grow downward. Each step looks at a corner of the part that is left. If the corner is too small, its whole row is too small, so the step deletes that row. If it is too big, the step deletes the whole column. No step deletes a cell with the right sum.

> **Note:** The proof needs one thing: sorted data, so a move rules out a value for **every** partner.
