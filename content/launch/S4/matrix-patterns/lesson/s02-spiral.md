A spiral walk takes the outer ring, then the next one inside. Keep **4 boundaries**: `top` and `bottom` are the first and last rows not used yet, and `left` and `right` do the same for columns. Each side you walk uses up one row or one column, so one boundary moves inward.

```text
top = 0, bottom = n - 1, left = 0, right = m - 1
while top <= bottom and left <= right:
    top row:      j = left .. right,  then top++
    right column: i = top .. bottom,  then right--
    if top <= bottom:  bottom row:  j = right .. left, then bottom--
    if left <= right:  left column: i = bottom .. top, then left++
```

Why the two `if` checks? The first two sides move `top` and `right`. If only one row was left, `top` is now past `bottom`, and the bottom row is the row you just walked. Walking it again prints it twice. One column left has the same problem. The first two sides need no check: the `while` promised at least one row and one column.

Suresh is a halwai in Indore. He packs barfi pieces from a tray, outer ring first, clockwise. **Worked example 1** runs the template on 5 trays, with the pieces numbered row by row. The 3 × 5 tray gives `1 2 3 4 5 10 15 14 13 12 11 6 7 8 9`. Its inner ring is the single row `7 8 9`, so the stop check matters there. The 1 × 4 and 4 × 1 trays give each piece once.

To go **anticlockwise**, keep the 4 boundaries and change the order of the sides: left column down, bottom row right, right column up, top row left. The checks guard the 3rd and 4th sides. The hands-on task asks for this.

A **snake** walk is simpler: even rows left to right, odd rows right to left, picked with `if (i % 2 == 0)`.

> **Note:** Each cell is taken once, so the walk is O(nm). Count the output: it must have exactly n·m numbers.
