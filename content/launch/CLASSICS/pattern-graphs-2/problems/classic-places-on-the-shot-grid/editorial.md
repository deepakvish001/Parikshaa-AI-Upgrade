## Problem

**Fill a k by k grid with the actors 1 to k so that all above and left rules hold, or print -1.**

```text
Input   Output
3 2 1   0 0 3
3 1     1 0 0
1 2     0 2 0
2 3
```

The above rules force the rows in the order 3, 1, 2. The single left rule needs 2 before 3 in columns, and the order 1, 2, 3 does that.

## Understand The Problem

- An above rule talks only about rows. A left rule talks only about columns.
- Actors may share a row, but giving each its own row and column is always allowed.
- A loop in either list means no grid exists.

> **Note:** Any correct grid is accepted, so there is no need to search for a special one.

## Coming Up With The Solution

### Example 1: four actors with a small chain

Take 4 actors with above rules 4 2 and 2 1, and a left rule 1 4. A row order is 3, 4, 2, 1. A column order is 1, 2, 3, 4. So actor 3 sits at row 1, column 3, actor 4 at row 2, column 4, actor 2 at row 3, column 2, and actor 1 at row 4, column 1.

**Why this example?** Actor 3 has no rule and can go anywhere, and actor 1 is last by rows but first by columns. It shows that the two orders are fully separate.

### Brute force

Try every line-up of the actors for the rows and check the above rules, then do the same for the columns. There are k factorial line-ups, so it stops working long before 400 actors.

### Optimal

Draw an arrow from a to b for every above rule. A topological sort takes an actor only when nobody must be above it, so the order it gives obeys every rule. If some actors are never taken, the arrows have a loop. Do the same with the left rules. Then actor x goes to the cell given by its two places. All places are different, so no two actors share a cell.

## Writing The Solution

Read the input, call `placeActors`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-places-on-the-shot-gri-run]]

The time complexity is O(k² + r + c) and the extra space is O(k² + r + c).

Common mistake: Using the depth of a rule chain as the row number. Two free actors then get the same row and column and one overwrites the other.

**When two kinds of rules never touch each other, solve them one at a time.**
