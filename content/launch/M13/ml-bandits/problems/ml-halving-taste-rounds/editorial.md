## Problem

**Run the tasting rounds, find the winning recipe, count the plates of each recipe and measure the regret.**

```text
Input                 Output
1                     2 16.000000
4 3 8 20              1 3 15 1
6 5 4
8 3 6
7 9 8
4 10 10
5.50 6.00 7.50 8.00
```

Four recipes need two rounds. One plate each keeps recipes 1 and 2, two more plates each make 2 the winner. It also gets the last 12 plates. Recipe 3 is truly the best, but one poor plate threw it out early.

## Understand The Problem

- `L` is fixed before the first round and does not change.
- `n` counts new plates, but the average is over all tasting plates so far.
- Plates that rounding down leaves over are cooked with the winner.

> **Note:** An equal split over all recipes wastes most plates on recipes that are clearly poor. Halving moves those plates to the close race at the end.

## Coming Up With The Solution

### Example 1: three recipes

Budget 12, three recipes, sizes 3 and 2, so two rounds. Round 1 gives 12 / 6 = 2 plates each with totals 9, 14, 11: recipe 0 leaves. Round 2 gives 12 / 4 = 3 plates each with marks adding 15 and 19: totals 29 and 30. Recipe 2 wins, although it was behind.

**Why this example?** An odd number of recipes shows which half stays, and the last round shows why the marks are added up.

### Brute force

Add up all marks of every recipe again each time one has to leave. With 256 recipes this adds the same marks more than a hundred times.

### Optimal

All recipes left have the same number of plates, so totals compare like averages, and whole numbers make ties exact. Remember how many columns are used, add only the new ones, and sort by falling total with a stable sort. Keep the first half, rounded up. At the end give the winner all plates left, and multiply each count by its gap to the best true average.

## Writing The Solution

Read the input, call `taste_and_serve`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k c + k log k) and the extra space is O(k).

Common mistake: Starting each round from zero marks. Then the last round decides alone, and the plates before it were wasted.

**Spend little on the clearly weak and most on the last close rivals.**
