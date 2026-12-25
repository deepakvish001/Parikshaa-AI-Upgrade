## Problem

**Count the right and down paths that step on an even number of switch tiles and no locked cell.**

```text
Input   Output
3 3     1
.S.
.#.
..S
```

The middle is locked, so there are two paths. Only the upper one has an even number of switches.

## Understand The Problem

- The first and the last cell count too.
- A locked cell has no paths at all, and nothing can go through it.
- The count is taken modulo 1000000007.

> **Note:** Only whether the number of switches is even or odd matters, not the number itself.

## Coming Up With The Solution

### Example 1: a small floor

Take rows `..` and `S.`. The first cell has 1 off and 0 on. The cell to its right copies that. The cell below is a switch, so its counts swap: 0 off and 1 on. The last cell adds its two neighbours: 1 off and 1 on. So one path is good.

**Why this example?** The two paths differ only by the switch, and the two counts keep them apart.

### Brute force

Follow every path and count its switches. A 500 by 500 floor has far more paths than can ever be listed.

### Optimal

A path reaches a cell from above or from the left. For each cell keep the number of paths with the light off and with it on. Add the pairs from the two neighbours, and if the cell is a switch, swap them. A locked cell gets two zeros. One row of pairs is enough memory, because each row needs only the row above.

## Writing The Solution

Read the input, call `darkWays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:hostel-night-corridor-light-le-run]]

The time complexity is O(r · c) and the extra space is O(c).

Common mistake: forgetting the switch on the first cell, or filling the first row with ones past a locked cell.

**If one extra fact about the path matters, keep one count for each value of that fact.**
