## Problem

**Count the wheels of `k` strengths with product at most `n`, where turned wheels are the same.**

```text
Input   Output
2 16    27
```

Of the 50 ordered pairs, 4 have equal strengths. The other 46 make 23 wheels, and 23 + 4 = 27.

## Understand The Problem

- `k` goes up to `10^9`, but a product of at most `10^8` has at most 26 factors above 1.
- All other slots hold clear glass.
- A turn can leave a wheel unchanged only if the wheel is one block repeated.

> **Note:** Only the strengths above 1 and their places matter.

## Coming Up With The Solution

### Example 1: four slots, limit 16

Take `k = 4` and `n = 16`. All rows: 204. Rows made of 2 equal blocks have a block product of at most 4, which gives 8. Rows made of 4 equal blocks have strength 1 or 2, which gives 2, and 2 turns do this. The sum is 204 + 8 + 2 · 2 = 216, and 216 / 4 = 54.

**Why this example?** It shows three different limits, 16, 4 and 2, in one sum.

### Brute force

Build all rows and turn them. For large `k` there are far too many rows.

### Optimal

Average over the turns. For `t` equal blocks there are `φ(t)` turns, and the block has `k / t` slots and a limit of the whole `t`-th root of `n`. If `2^t > n`, only the clear wheel is left. To count rows with a limit, list the factors above 1 in non-decreasing order. Adding a factor multiplies the placements by the free slots, divided by the length of its run. All last factors larger than the previous one share one value, so add them with one multiplication.

## Writing The Solution

Read the input, call `countWheels`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:filter-wheels-within-dimming-run]]

The time complexity is O(M(n) + √k), M(n) is the number of factor lists with room for a larger last factor and the extra space is O(log n).

Common mistake: cutting a floating root. The cube root of 125 can become 4.

**A repeated block turns a product limit into a root.**
