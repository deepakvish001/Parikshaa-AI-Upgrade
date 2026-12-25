## Problem

**What does the wrapped garden look like after the given weeks, when all cells change together?**

```text
Input     Output
1         X......
7 7 1     .......
X......   .......
.......   ..###..
...#...   .......
...#...   .......
...#...   .......
.......
.......
```

A column of three plants turns into a row of three: the ends have only one neighbour, and the soil beside the middle has three.

## Understand The Problem

- Left and right edges touch; top and bottom do not.
- Stones are never plants, neither counted nor grown over.

> **Note:** all counts of a week come from the old garden.

## Coming Up With The Solution

### Example 1: across the seam

Take one row, `#.#`, so `c = 3`. The two plants touch round the back, so each has only 1 neighbour and dies. The soil in the middle has 2 neighbours and stays soil. The next week is `...`.

**Why this example?** it shows the column wrap, and that 1 neighbour is not enough.

### Brute force

Visit every cell and check 8 positions. With `20000` cells and `30` weeks that is about five million checks in Python each time you run it.

### Optimal

Keep a 0/1 map of plants. Pad one zero row above and one below, then `np.roll` the padded map by every pair of shifts in `-1, 0, 1` and add the nine results. Rolling columns gives the wrap that is wanted; the zero rows stop plants crossing from top to bottom. Cut the padding away and subtract the map itself. Two masks give the births and the survivors, `& ~stone` protects stones, and `np.where` puts the value `2` back.

## Writing The Solution

Read the input, call `grow`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(weeks * r * c) and the extra space is O(r * c).

Common mistake: pasting the familiar rule, where a plant with 4 neighbours dies.

**A neighbour count is a sum of shifted copies; decide each edge on purpose.**
