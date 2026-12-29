For every node of a binary tree, find the next node to its right on the same level. Person `1` is at the top. Each person has at most two assistants, a **left** one and a **right** one.

Row 1 holds person `1`, row 2 their assistants, row 3 the assistants of those, and so on. Inside a row, people stand from left to right in chart order: everyone under a left assistant stands before everyone under the right assistant.

**For every person, find who stands immediately to the right in the same row.** Write `0` for the last person of a row.

Write the function `neighbours(n, left, right)` (in Python and C too) that returns this number for persons `1` to `n`. Try to use no queue: the links you make in one row can walk you through the next.
