Numbers are deleted from a search tree one at a time, by the rules below. **Print the numbers that remain, in top-first order**: a number, then everything on its left, then everything on its right.

The tree holds phone extension numbers, all different, with smaller ones on the **left** and larger ones on the **right**. To remove a leaver's number:

- If it has nothing below it, its place becomes empty.
- If it has one side below it, the top of that side moves up into its place.
- If it has both sides, there are two candidates: the **largest number on the left side** and the **smallest on the right side**. The one **closer in value** to the leaving number takes its place; if both are equally close, take the smaller one. The candidate's old place is then removed by these rules.

A number that is not in the tree changes nothing.

Write `removeStaff(n, val, left, right, leavers)` (in Python and C: `remove_staff`) that returns this list.
