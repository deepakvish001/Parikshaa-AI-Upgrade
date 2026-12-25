A music student has written a whole raga performance as a string `s`, one lowercase letter for each beat. Between repeats of a line, her teacher always takes a breath of exactly `g` beats.

A **triple** is given by a start beat and a length `L ≥ 1`. Reading from that start, the string has: a line of `L` beats, then `g` beats of anything, then the **same line** again, then `g` beats of anything, then the same line a third time. All of it must lie inside `s`.

**Count the triples in `s`.** Two triples are different if their start or their length differs, even if the letters are the same.

Write the function `countThrice(g, s)` (in Python and C: `count_thrice`).
