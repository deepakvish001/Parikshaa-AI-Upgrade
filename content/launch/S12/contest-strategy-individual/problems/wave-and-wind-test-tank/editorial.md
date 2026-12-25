## Problem

**Choose machine levels and filings to break the most autopilots in T minutes.**

```text
Input    Output
4 2 20   3
3 9
8 2
5 5
12 12
```

Levels 6 and 3 break three autopilots, and 9 + 6 is within 20.

## Understand The Problem

- One strong side is enough to break an autopilot.
- Machine time is paid once, filing time once per autopilot.
- A level must be above the limit, not equal to it.

> **Note:** If K autopilots are possible, K − 1 are possible too.

## Coming Up With The Solution

### Example 1: two opposite autopilots

Take limits (1, 9) and (9, 1) with h = 1. To break both with one machine costs level 10. With both machines, levels 2 and 2 cost 4, and two filings make 6.

**Why this example?** It shows that mixing the machines can be far cheaper than either one.

### Brute force

Try every pair of levels and count. With 50000 autopilots there are billions of pairs.

### Optimal

Binary search on K. For a given K, only X = 0 or a wave limit plus one matters. Go through autopilots from the largest wave limit down. At X, the ones already passed survive the waves; if `need = K − (n − survivors)` is positive, Y is the need-th smallest wind limit among them, plus one. Each step adds one survivor and raises need by one, so two heaps keep it. Compare `X + Y + h·K` with T.

## Writing The Solution

Read the input, call `mostHacks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:wave-and-wind-test-tank-run]]

The time complexity is O(n log n log n) and the extra space is O(n).

Common mistake: treating each autopilot alone by its weaker side. The levels are shared, so the choices are linked.

**Fix the count, then sweep one level and track the other as a k-th smallest.**
