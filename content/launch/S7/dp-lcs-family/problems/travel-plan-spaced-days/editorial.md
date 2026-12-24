## Problem

**Count the ways to book the plan's tickets on days with a gap between lo and hi.**

```text
Input    Output
1 2      3
aabbbb
ab
```

With gaps of 1 or 2 days, the a on day 1 or 2 can be followed by a b on days 3 or 4. The allowed pairs are (1,3), (2,3) and (2,4), so the answer is 3.

## Understand The Problem

- Days must increase, with a gap from `lo` to `hi`.
- The same letters on different days count as different ways.
- The count is printed modulo 1000000007.

> **Note:** Without the gap limits one simple running count would be enough; the limits need to know the last day.

## Coming Up With The Solution

### Example 1: a fixed gap

Take `btbt`, plan `bt`, with lo = hi = 3. The b on day 1 allows day 4, which holds t: one way. The b on day 3 would need day 6, which does not exist. So the answer is 1.

**Why this example?** A fixed gap makes it clear that not every later day can be used.

### Brute force

Try every choice of days, one letter after another. With a long calendar and a long plan the number of choices is astronomically large.

### Optimal

Let `ways[i]` be the number of ways to book the first letters of the plan with the last one on day `i`. For the next letter, a day `i` with that letter gets the sum of `ways` from `i - hi` to `i - lo`. Build a running total of the old row, so each sum is one subtraction. Do this once for each plan letter and add the final row.

## Writing The Solution

Read the input, call `tripWays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:travel-plan-spaced-days-run]]

The time complexity is O(n · m) and the extra space is O(n).

Common mistake: getting the window ends wrong by one, or forgetting that the difference of two totals must be taken modulo after subtracting.

**A count over a window of earlier days is a difference of two prefix sums.**
