Notes are numbered `1, 2, ..., m`, and a **melody** is a sequence of exactly `L` notes. **Count the allowed melodies, modulo `1000000007`.**

- A melody is allowed only if **every two neighbouring notes have greatest common divisor 1**.
- Notes in the list `banned` cannot appear anywhere.
- If every note is banned, the answer is `0`.
- The note `1` may be played twice in a row, because `gcd(1, 1) = 1`. No other note may.

Write the function `countMelodies(m, L, banned)` (in Python and C: `count_melodies`).
