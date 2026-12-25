A goldsmith has `n` metal bars lying in one row. Every bar has a **grade**.

In one step he picks two bars that are **next to each other** and whose grades are **equal or differ by exactly 1**, and welds them into a single bar. The new bar takes their place in the row, and its grade is **the higher of the two grades plus 1**. For example, grades `4` and `4` give `5`, and grades `4` and `3` also give `5`. Grades `4` and `2` cannot be welded.

He may do any number of steps, in any order.

**Find the smallest number of bars that can be left in the row.**

Write the function `fewestBars(grade)` (in Python and C: `fewest_bars`) that returns this number.
