## Problem

**Put the rows in the given mixed order and cut the last part off as the test pile.**

```text
Input       Output
1           3 2
5 2 40      40 4
10 1        10 1
20 2        50 5
30 3        20 2
40 4        30 3
50 5
3 0 4 1 2
```

The mixed list starts with row 3 and ends with rows 1 and 2; the size is 2, so those last two are the test pile.

## Understand The Problem

- `order[i]` says which row comes to place `i`, not where row `i` goes.
- The size is rounded, with an exact half going up, and then kept between 1 and `n - 1`.
- Both piles stay in the mixed order.

> **Note:** The test pile must look like the rows the model will meet later. A pile with one colony only judges the model on that colony.

## Coming Up With The Solution

### Example 1: four shops

Rows 0 to 3 are P, Q, R, S, the order is 2, 3, 1, 0 and the percent is 30. The mixed list is R, S, Q, P. 30 percent of 4 is 1.2, so the size is 1. Train is R, S, Q and test is P.

**Why this example?** The order here is not its own opposite: reading it the wrong way round would give S, R, P, Q.

### Brute force

Walk over the places and copy one row at a time to the right list. The number of steps is the same as before, but each step is slow Python work, for 20,000 rows and 6 columns 120,000 copies.

### Optimal

Indexing with a whole array of row numbers, `rows[order]`, gives a new array in the mixed order, so the input is not touched. The size `(n * percent + 50) // 100` rounds in whole numbers and is never hurt by a float. After limiting it, one cut at `n - size` makes both piles.

## Writing The Solution

Read the input, call `split_rows`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · d) and the extra space is O(n · d).

Common mistake: Using Python's `round` for the size. It sends 2.5 to 2, the even neighbour, while this office wants 3.

**Mix first, cut once, and let every row go to one pile only.**
