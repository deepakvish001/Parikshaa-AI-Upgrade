## Problem

**Walk right and down to the last cell with the chai as hot as possible, using the lid at most once.**

```text
Input      Output
2 3 5 10   5
-2 -6 3
4 -5 -2
```

The walk that goes down first meets 4 and then -5. With the lid on the -5 cell the heat goes 3, 7, 7, 5.

## Understand The Problem

- The cap `h` applies after every cell, not only at the end.
- A walk ends the moment its heat is `0` or less, and a later stall cannot save it.
- The lid is optional and works on one cell only.

> **Note:** Because of the cap, the sum of the cells on a walk does not tell you the heat.

## Coming Up With The Solution

### Example 1: a tiny two by two ground

Let the start heat be 6, the cap 7, and the rows be 5 then 1, and -8 then 2. Going right gives 7, then 7, then 7 after the last cell is cut. Going down gives 7, then the -8 cell, which only the lid survives, then 7. Both reach 7, but only the first still has its lid.

**Why this example?** It shows that the cap wastes heat, and that the lid is worth keeping.

### Brute force

Try every walk and every place for the lid. A 300 by 300 ground has far too many walks.

### Optimal

Compare two walks that stand on the same cell with the lid in the same state. The hotter one stays at least as hot after any further cells, since adding the same number and cutting at `h` keeps the order. So only the maximum matters. For each cell take the better of the values from above and from the left. Apply the cell to get the lid unused and lid used values. The lid used value may also come from skipping this cell with the lid unused. Zero stands for spoilt and is never extended.

## Writing The Solution

Read the input, call `bestHeat`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:chai-flask-walk-across-fest-gr-run]]

The time complexity is O(r · c) and the extra space is O(c).

Common mistake: taking the walk with the largest sum and then applying the lid and the cap to it.

**When more is never worse, keep just the maximum, once for each state.**
