Each student was in a study hall from minute `l` to minute `r`, **both** minutes included. A warden does **rounds**: in a round at minute `x` he signs for every student who is in the hall then, that is, every student with `l ≤ x ≤ r`.

A student who arrives or leaves exactly at minute `x` is still signed. A student with `l = 4` and `r = 4` is there for exactly minute 4.

**For each evening, print the fewest rounds so that every student is signed at least once.**

Write the function `fewestRounds(students)` (in Python and C: `fewest_rounds`) that returns this number for one evening. The students are given in any order. There is at least one student, so at least one round is always needed.
