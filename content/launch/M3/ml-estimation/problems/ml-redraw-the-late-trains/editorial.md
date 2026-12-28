## Problem

**Find how far a median could move by redrawing the list from itself many times.**

```text
Input            Output
1                20.000000 12.583057 17.500000 25.000000
3 4 5 50
10.0 40.0 20.0
```

The four medians are 20, 40, 20 and 10. Their mean is 22.5 and the squared gaps add up to 475, so the spread is the root of 475 / 3.

## Understand The Problem

- A redraw has the same length as the list, and places may repeat.
- `level` is the share kept in the middle; what is left is cut equally on both sides.
- The answer is fixed by `seed`, so the call must be exactly the one given.

> **Note:** This is the bootstrap. For a mean there is a formula for the standard error; for a median there is no simple one, and redrawing works for both.

## Coming Up With The Solution

### Example 1: three buses

Delays 4, 6 and 30. The rows of places 0 0 2, 1 2 2 and 1 0 1 give 4 4 30, 6 30 30 and 6 4 6. Their medians are 4, 30 and 6: mean 13.33, and the standard deviation with divisor 2 is 14.47.

**Why this example?** One far value makes the median jump, and the redraws show it.

### Brute force

Go through the redraws one by one, sort each, read its middle. With 200,000 redraws of ten trains that is 200,000 separate calls, each doing almost nothing.

### Optimal

`late[places]` turns the whole table of places into a table of delays in one step. `np.median` with `axis=1` gives one number a redraw. The standard deviation needs `ddof=1`, and `np.percentile` at `(100 - level) / 2` and `(100 + level) / 2` follows the straight-line rule of the statement by itself.

## Writing The Solution

Read the input, call `redraw_median`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(b · n) and the extra space is O(b · n).

Common mistake: Taking the medians along `axis=0`. The code runs, but it mixes different redraws and returns `n` numbers.

**When you cannot see new data, let the data stand in for the world and draw again.**
