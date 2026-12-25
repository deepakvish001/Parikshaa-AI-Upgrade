## Problem

**Count coverings by planks of two cells in which no grid point touches four different planks.**

```text
Input   Output
2 4     4
....
....
```

Five coverings exist on the 2 by 4 floor, and one of them breaks the rule.

## Understand The Problem

- `#` cells are never covered.
- A point next to a mount or on the border can never have four planks.
- Layouts differ only by which cells are paired.

> **Note:** Count layouts, not the order in which planks are laid.

## Coming Up With The Solution

### Example 1: one point and its four sides

Around one point are four cells: two in this column and two in the next. A plank can join the two here, join the two there, or cross from here to there in the upper or lower row. If none of the four happens, four planks meet.

**Why this example?** Three of the four sides are known when a column is filled. Only the plank in the next column is still open.

### Brute force

Lay planks one by one and check all points at the end.

### Optimal

Fill one column at a time. The state holds the cells of the column that are already taken by flat planks. For the current column choose, for every other free cell, an upright plank or a flat plank to the right. A point with four free cells, no upright here and no flat plank crossing it must get an upright plank in the next column, so add it to the state as a need. A choice is valid only if its upright planks cover every need. At the end nothing may be left over.

## Writing The Solution

Read the input, call `countFloors`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:shoot-floor-planks-no-four-cor-run]]

The time complexity is O(w · S · T), S states and T ways to fill one column, both small for h = 9 and the extra space is O(2^(2h)).

Common mistake: Applying the rule to points next to a mount.

**A rule about a small square can be carried as a promise the next column must keep.**
