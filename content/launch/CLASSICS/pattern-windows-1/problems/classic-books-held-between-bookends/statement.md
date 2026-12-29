For each query range of a shelf string, count the books that have a bookend on both sides inside the range. The string `s` uses `b` for a book and `|` for a bookend.

In one check, only the places `l` to `r` are looked at. A book in this part is **held** when there is a bookend somewhere to its left **and** one somewhere to its right, and both lie inside the part.

**For every check, find the number of held books.**

Write the function `countHeld(s, checks)` (in Python: `count_held`) that returns one number for each check. In C the function `count_held` fills the array of answers.
