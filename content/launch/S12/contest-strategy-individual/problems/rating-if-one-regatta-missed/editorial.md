## Problem

**For every regatta, give the final rating when only that one is missed.**

```text
Input                     Output
5 1600                    1519 1604 1435 1735 1535
2000 1200 2400 800 1600
```

Each of the five numbers is the season replayed without one regatta.

## Understand The Problem

- The rounding happens after every regatta.
- Each answer skips exactly one regatta.
- Performances are the same in every world.

> **Note:** Two worlds with the same rating at the same time stay equal for ever.

## Coming Up With The Solution

### Example 1: two worlds that meet

With r = 10 and r = 11 and performance 2, both become 8, because 32 / 4 = 8 and 35 / 4 rounds down to 8. From then on they never differ.

**Why this example?** Merging such worlds is what makes the work small.

### Brute force

Replay the season for each missed regatta: 10 billion updates for n = 100000.

### Optimal

Walk through the regattas once. Keep the real rating and one entry per different rating among the worlds already started. At regatta i, update every entry, joining entries that become equal with union-find, then add the world that skips i, which has the real rating from before. A gap shrinks to about three quarters each time, so only a few dozen ratings stay different. At the end each world reads the value of its group.

## Writing The Solution

Read the input, call `ratingsWithoutOne`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rating-if-one-regatta-missed-run]]

The time complexity is O(n · w), w is a few dozen distinct ratings and the extra space is O(n + 4000).

Common mistake: using fractions or a formula for the lost points; rounding makes such shortcuts wrong. Also assuming that the difference always dies out: a gap of a few points can stay.

**When an update shrinks differences, merge equal states.**
