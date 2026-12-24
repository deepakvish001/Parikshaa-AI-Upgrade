An office keeps its phone extension numbers in a tree: below every number, smaller ones are on the **left** and larger ones on the **right**. All are different. People leave one at a time, and each leaver's number is removed like this:

- If it has nothing below it, its place becomes empty.
- If it has one side below it, the top of that side moves up into its place.
- If it has both sides, there are two candidates: the **largest number on the left side** and the **smallest on the right side**. The candidate **closer in value** to the leaving number takes its place; if both are equally close, take the smaller one. The candidate's old place is then removed by the rules above.

A number that is not in the directory changes nothing.

**Print the numbers that remain, in top-first order**: a number, then everything on its left, then everything on its right.

Write the function `removeStaff(n, val, left, right, leavers)` (in Python and C: `remove_staff`) that returns this list.
