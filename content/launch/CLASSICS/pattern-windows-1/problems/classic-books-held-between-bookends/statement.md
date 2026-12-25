A library shelf is written as a string `s`. The letter `b` is a book and `|` is a bookend.

The librarian checks parts of the shelf. In one check, only the places `l` to `r` are looked at. A book in this part is **held** when there is a bookend somewhere to its left **and** a bookend somewhere to its right, and both bookends lie inside the part.

**For every check, find the number of held books.**

Write the function `countHeld(s, checks)` (in Python: `count_held`) that returns one number for each check. In C the function `count_held` fills the array of answers.
