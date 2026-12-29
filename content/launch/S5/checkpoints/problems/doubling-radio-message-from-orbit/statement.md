Find the letter at position `m` of a message that doubles in each of `k` rounds.

- After round 1 the message is `a`.
- In round `r` (from 2 to `k`), the new message is: the old message, then the `r`-th letter of the English alphabet in small form (`b` for round 2, `c` for round 3, …), then a **flipped copy** of the old message.

In a flipped copy every small letter becomes capital and every capital becomes small; order stays. So the message is `a` after round 1, `abA` after round 2, and `abAcaBa` after round 3. Positions start from 1.

Write the function `signalLetter(k, m)` (in Python and C: `signal_letter`) that **returns the letter at position `m` after `k` rounds**.
