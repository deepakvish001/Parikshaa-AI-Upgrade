For every position `p` of a string `s`, find the length of the shortest proof that covers `p`.

- A **proof** is a substring (no gaps) of `s` that appears **exactly once** in `s`, counting overlapping places,
- and appears **nowhere** in another string `t`.

Write the function `proofLengths(s, t)` (in Python and C: `proof_lengths`). **Return the `n` numbers, one per position of `s`, with `-1` where no proof covers it.**
