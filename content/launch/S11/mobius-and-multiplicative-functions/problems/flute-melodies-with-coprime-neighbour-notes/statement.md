A flute teacher numbers the notes `1, 2, ..., m`. A **melody** is a sequence of exactly `L` notes. The teacher allows a melody only if **every two neighbouring notes have greatest common divisor 1**. Some notes are broken on the school flute: they are in the list `banned` and cannot appear anywhere.

**Count the allowed melodies, modulo `1000000007`.** If every note is banned, the answer is `0`.

The note `1` may be played twice in a row, because `gcd(1, 1) = 1`. No other note may.

Write the function `countMelodies(m, L, banned)` (in Python and C: `count_melodies`).
