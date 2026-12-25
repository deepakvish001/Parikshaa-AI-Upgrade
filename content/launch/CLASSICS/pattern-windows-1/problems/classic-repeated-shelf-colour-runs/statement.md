The town library puts a colour sticker on the spine of every book: `R`, `G`, `B` or `Y`. One long shelf is written down as a string `s`, one letter for each book, from left to right.

A **run** is the string of exactly `k` neighbouring letters. The librarian wants to know which runs occur at **two or more starting places**. Two places may overlap.

**List every such run once, in the order in which the runs first appear on the shelf.**

Write the function `repeatedRuns(s, k)` (in Python: `repeated_runs`). In C the function `repeated_runs` writes the starting index of the first appearance of each such run and returns how many there are.
