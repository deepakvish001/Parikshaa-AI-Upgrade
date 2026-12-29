**Find the position of the first number on a note that no search tree could produce after the numbers before it.** If the whole note is possible, the answer is `0`.

- The tree has all different numbers, smaller ones on the left and larger ones on the right. You do not see it.
- A search for parcel `t` starts at the top, reads a number, moves to the smaller or larger side towards `t`, reads again, and **stops as soon as it reads `t`**.
- The note lists `m` numbers said to be read, in order, in one such search. The search may have stopped early without finding `t`.

Write `firstBad(m, seen, t)` (in Python and C: `first_bad`) that returns this position.
