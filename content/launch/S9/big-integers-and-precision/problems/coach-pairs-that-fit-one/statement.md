A train has `n` coaches. In coach `i`, exactly `a[i]` out of `b[i]` equal parts of the floor space are taken, so the coach is filled to the fraction `a[i] / b[i]`. All coaches are the same real size, but each was measured with its own `b[i]`.

Two coaches can be **merged** into one if their two fractions add up to **at most 1**.

**Count the pairs of coaches that can be merged.** Each pair is counted once. The pairs are only counted, nothing is really moved, so one coach can be in many pairs.

Write the function `countPairs(a, b)` (in Python and C: `count_pairs`) that returns the number of such pairs.
