A satellite builds a message in `k` rounds, using the letters of the English alphabet.

- After round 1 the message is just `a`.
- In round `r` (from 2 to `k`), the new message is: the old message, then the `r`-th letter of the alphabet in small form (`b` for round 2, `c` for round 3, …), then a **flipped copy** of the old message.

In a flipped copy every small letter becomes capital and every capital letter becomes small. The order of the letters stays the same.

So the message is `a` after round 1, `abA` after round 2, and `abAcaBa` after round 3.

**Find the letter at position `m` of the message after `k` rounds.** Positions start from 1.

Write the function `signalLetter(k, m)` (in Python and C: `signal_letter`) that returns that letter.
