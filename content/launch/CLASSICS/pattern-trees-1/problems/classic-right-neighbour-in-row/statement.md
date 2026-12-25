A film set has a crew chart. It is a binary tree. Person `1` is the director at the top. Each person has at most two assistants, a **left** one and a **right** one.

For the group photo, row 1 holds the director, row 2 holds the director's assistants, row 3 holds their assistants, and so on. Inside a row, people stand from left to right in chart order. Everyone under a left assistant stands before everyone under the right assistant.

**For every person, find who stands immediately to the right in the same row.** Write `0` for the last person of a row.

Write the function `neighbours(n, left, right)` (in Python and C too) that returns this number for persons `1` to `n`. Try to use no queue: the links you make in one row can walk you through the next.
