## Problem

**Count the topmost self-supporting areas and the villages they cover.**

```text
Input            Output
6                2 5
-9 2 -1 -3 4 1
1 1 2 2 3
```

Village 1 has sum -6, so no board there. Villages 2 and 3 have sums 3 and 0, so both get boards and everything below them is covered.

## Understand The Problem

- The area of a village includes all villages below it, at any depth.
- A sum of exactly 0 counts as self-supporting.
- A village under a board is covered even if its own sum is negative.

> **Note:** The sums can reach 10 billion, which does not fit a 32-bit integer.

## Coming Up With The Solution

### Example 1: a chain of four villages

Take balances -5, 2, -4, 3 in one chain. From the bottom the sums are 3, -1, 1 and -4. Village 1 gets no board. Village 2 has sum 1, so it gets the only board and covers 3 villages.

**Why this example?** Village 4 is also good on its own, but it lies under village 2 and gets no board.

### Brute force

For each village, walk over all villages and add those whose route passes through it. This is far too slow for 100000 villages.

### Optimal

Children have larger numbers, so going from n to 2 and adding each sum to the parent gives every area sum. Then walk from 1 to n. A village is covered if its parent is covered. Otherwise, a sum of 0 or more places a board and covers it.

## Writing The Solution

Read the input, call `surplusBoards`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:topmost-water-surplus-villages-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: placing a board on every good village, so boards nest inside one another.

**One pass up for the sums and one pass down for the choice.**
