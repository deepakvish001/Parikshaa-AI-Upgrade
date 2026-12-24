## Problem

**Choose the selling order from two trays so that the sum of sale number times base price is as large as possible.**

```text
Input   Output
2 2     23
4 1
3 2
```

The order 3, 2, 4, 1 keeps the dear box 4 for the third sale and earns 23.

## Understand The Problem

- Only the front box of a tray can be sold.
- The order inside one tray never changes.
- The sale number counts both trays together.

> **Note:** State: boxes already sold from each tray. Transition: the last sale came from the first tray or from the second. Base case: nothing sold, 0.

## Coming Up With The Solution

### Example 1: one cheap box hiding a dear one

Let the first tray be 1, 9 and the second 5. The order 5, 1, 9 earns 5 + 2 + 27 = 34. The order 1, 5, 9 earns 38, and 1, 9, 5 earns 34. The best is 38.

**Why this example?** Taking the smaller front box first works here, but it is not always right, so all orders must be compared.

### Brute force

Recurse with both choices at every sale. With 1000 boxes in each tray the number of orders has hundreds of digits.

### Optimal

After taking i and j boxes, the next sale number is fixed at i + j + 1, so the history does not matter. That leaves about a million states. Fill them row by row. A cell reads the cell above and the cell on the left, so one row of length m + 1 is enough.

## Writing The Solution

Read the input, call `bestEarning`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:jalebi-two-trays-rising-price-run]]

The time complexity is O(n · m) and the extra space is O(m).

Common mistake: trusting a greedy rule such as cheaper front first. A dear box behind a mid one breaks it.

**Two queues, two indices: the time is their sum.**
