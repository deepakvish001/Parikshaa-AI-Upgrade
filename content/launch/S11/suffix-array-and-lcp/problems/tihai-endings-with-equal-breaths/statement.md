A performance is a string `s` of lowercase letters. A **triple** is given by a start beat and a length `L ≥ 1`. **Count the triples in `s`.**

Reading from the start beat, the string has: a line of `L` beats, then `g` beats of anything, then the **same line** again, then `g` beats of anything, then the same line a third time. All of it must lie inside `s`.

Two triples are different if their start or their length differs, even if the letters are the same.

Write the function `countThrice(g, s)` (in Python and C: `count_thrice`).
