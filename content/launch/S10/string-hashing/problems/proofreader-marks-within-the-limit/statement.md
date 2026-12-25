A proofreader compares the typed page `s` with the original `t`, both small letters. She turns `s` into `t` with **marks**. One mark does one of these:

- insert one letter,
- delete one letter,
- replace one letter by another,
- swap two letters that stand next to each other.

Marks do not overlap: a swapped pair is not changed again, and nothing is inserted between its two letters. The page goes back to the typist if it needs more than `k` marks.

**Find the fewest marks that turn `s` into `t`, or `-1` if that number is more than `k`.**

Write the function `fewestMarks(s, t, k)` (in Python and C: `fewest_marks`) that returns it.
