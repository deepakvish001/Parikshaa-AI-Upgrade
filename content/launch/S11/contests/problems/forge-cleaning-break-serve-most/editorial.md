## Problem

**Choose the start of a break of `d` minutes that leaves the most customers with `p` open minutes in one piece.**

```text
Input     Output
4 20 5    3 4
0 8 4
6 14 4
10 20 6
3 9 6
```

The bad starts are 0 to 3, 6 to 9, 10 to 15 and 0 to 8. Minute 4 lies only in the last range, so 3 customers are served.

## Understand The Problem

- The open time of a customer is split into the part before the break and the part after it.
- The two parts do not add up; one of them alone has to reach `p`.
- `t` can be as large as `T - d`, which is near `10^9`.

> **Note:** Trying every minute is impossible, but the answer changes only at a few points.

## Coming Up With The Solution

### Example 1: two customers on a short day

Take `T` = 10, `d` = 2, customers (0, 6, 4) and (4, 10, 4). The first is bad for `6 - 4 - 2 < t < 4`, so `t` from 1 to 3. The second is bad for `t` from 5 to 7. Start 0 is in neither, so the answer is 2 0.

**Why this example?** It shows that each customer gives one forbidden range and that gaps between ranges are the good starts.

### Brute force

Try each `t` and check every customer. With `T` up to `10^9` and 25000 customers this is around `2.5·10^13` checks.

### Optimal

A customer is served if `t ≥ l + p` or `t + d + p ≤ r`. So he is lost exactly for `r - p - d < t < l + p`. Cut each range to `0 .. T - d`. The number of ranges over a point drops only just after one ends, so checking `t = 0` and those points is enough. Sort the starts and the ends and move two pointers.

## Writing The Solution

Read the input, call `bestBreak`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:forge-cleaning-break-serve-mos-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: adding the open minutes before and after the break, or trying only the ends of the windows as `t`.

**Ask which choices fail for one item; then count how many failures cover each choice.**
