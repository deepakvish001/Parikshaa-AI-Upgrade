An undercover officer gets today's coded letter `s`. The gang already holds yesterday's letter `t`. To show a contact that the letter in hand is really today's, the officer reads out a **proof**: a piece of `s`, written without gaps, such that

- it appears **exactly once** in `s` (overlapping places count too), and
- it appears **nowhere** in `t`.

The contact points at one position `p` of `s`, and the proof must cover that position.

**For every position `p` of `s`, find the length of the shortest proof that covers `p`, or `-1` if there is none.**

Write the function `proofLengths(s, t)` (in Python and C: `proof_lengths`) that returns these `n` numbers.
