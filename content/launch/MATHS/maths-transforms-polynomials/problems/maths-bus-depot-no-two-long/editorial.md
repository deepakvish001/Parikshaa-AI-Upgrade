## Problem

**Count, for every total time, the rows of trips in which two long trips never touch.**

```text
Input     Output
4 1       1 2 3 4
1 1 0 0
```

With a 1-hour short trip and a 2-hour long trip, 4 hours give four duties.

## Understand The Problem

- The order of trips matters.
- `a[L]` counts different trips of the same length.
- Long means strictly more than `t` hours.

> **Note:** With `t = 0` every trip is long, so every duty has one trip.

## Coming Up With The Solution

### Example 1: a short trip of 1 and a long one of 2 hours

For 5 hours the duties are 11111, 1112, 1121, 1211, 2111, 212 and so on: the two 2-hour trips are fine only with a 1 between them. So 221 is out, and 212 stays.

**Why this example?** It shows that several long trips are allowed, only not side by side.

### Brute force

Keep two tables, duties ending short and ending long, and try every last trip. That is about n^2 / 2 multiplications, more than a billion for n = 50000.

### Optimal

Cut the duty so that each long trip stays with the short trip before it. Then a duty is an optional long trip followed by blocks, and the series is `(1 + L) / (1 - S(1 + L))`. Multiply to get the bottom, invert it by doubling the number of correct terms each round, and multiply by the top.

## Writing The Solution

Read the input, call `timetables`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-bus-depot-no-two-long-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: writing `1 / (1 - S - L)`, which lets long trips stand side by side.

**A rule between neighbours often disappears once you choose the right blocks, and then one series inverse does the whole table.**
