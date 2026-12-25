## Problem

**Count the stretches that can be put in order with effort at most `e`.**

```text
Input     Output
4 2       8
3 1 2 4
```

In `3 1 2 4` with `e` = 2, the sack of weight 3 must pass both 1 and 2, which costs 3. So the two stretches holding `3 1 2` fail, and 8 of 10 remain.

## Understand The Problem

- Only a pair where the left sack is strictly heavier is ever swapped, and it is swapped exactly once.
- So the effort is the sum of the lighter weight over such pairs.
- A longer stretch keeps all old pairs, so it never costs less.

> **Note:** The two ends of the window change the effort in different ways. On the right you pay by a count, on the left by a total.

## Coming Up With The Solution

### Example 1: a heavy sack in front

Take `5 2 2` with `e` = 3. The window `5` costs 0. Adding 2 costs 2. Adding the next 2 costs 2 more, total 4, too much. Remove 5: the lighter sacks total 4, so the effort is 0 again.

**Why this example?** It shows that the leaving sack 5 gives back 2 + 2, not 5 + 5.

### Brute force

Take every stretch and compare every pair inside it. With 50000 sacks there are more than a billion stretches, so this cannot finish.

### Optimal

Keep a window for each right end, as small on the left as needed. Two Fenwick trees indexed by weight hold the number of sacks and their total weight. When `v` enters on the right, every heavier sack in the window forms a new pair, so add `v` times that number. While the effort is above `e`, remove the left sack `u` and subtract the total weight of the sacks lighter than `u`. Then every start from `left` to `right` is good, so add `right - left + 1`.

## Writing The Solution

Read the input, call `cheapStretches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:restack-stretch-within-effort-run]]

The time complexity is O(n log M), M is the largest weight and the extra space is O(M).

Common mistake: treating equal weights as a wrong pair, or keeping the effort in 32 bits.

**Find what one sack adds and what it takes back, and the window does the rest.**
