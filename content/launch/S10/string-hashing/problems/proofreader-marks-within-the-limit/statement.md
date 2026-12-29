**Find the fewest marks that turn string `s` into string `t`, or `-1` if that number is more than `k`.** Both strings have small letters.

One mark does one of these:

- insert one letter,
- delete one letter,
- replace one letter by another,
- swap two letters that stand next to each other.

Marks do not overlap: a swapped pair is not changed again, and nothing is inserted between its two letters.

Write the function `fewestMarks(s, t, k)` (in Python and C: `fewest_marks`) that returns it.
