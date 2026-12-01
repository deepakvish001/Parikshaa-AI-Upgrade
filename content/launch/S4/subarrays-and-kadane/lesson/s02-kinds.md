3 words sound alike, but they mean different things. Take a train with 4 coaches in order: A, B, C, D.

- A **subarray** is a block of consecutive coaches, like B, C or A, B, C. You get it with 2 cuts. No gaps are allowed.
- A **subsequence** picks any coaches but keeps their order, like A, C, D. Gaps are fine. C, A is not allowed, because the order changed.
- A **subset** is just a group of coaches. Order does not matter, so {A, C} and {C, A} are the same subset.

Here are the counts for an array of `n` elements, without the empty choice:

| kind | how you choose | count | n = 4 | n = 20 |
|---|---|---|---|---|
| subarray | a start l and an end r, with l ≤ r | n(n+1)/2 | 10 | 210 |
| subsequence | each element in or out, order kept | 2^n − 1 | 15 | 1048575 |
| subset | each element in or out | 2^n − 1 | 15 | 1048575 |

Why n(n+1)/2? There are `n` blocks of length 1, `n − 1` blocks of length 2, and so on, down to 1 block of length `n`. So the count is n + (n − 1) + ... + 1.

Why 2^n − 1? Each element is taken or not: 2 choices, `n` times. Then remove the 1 empty choice.

The counts match, but problems use them differently. "Longest increasing subsequence" cares about order. "Pick items with total weight W" does not.

The best-sum subsequence is easy: take every positive number. The best-sum **subarray** is the real puzzle, because the block must stay whole.

> **Note:** Read the question word by word. "Subarray" or "contiguous" means a block. If gaps are allowed, Kadane is the wrong tool.
