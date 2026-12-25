## Problem

**Find the fewest days to pass all bills, and which house should sit first.**

```text
Input     Output
4 3 2     3 1
1 2 1 2
1 2
2 3
1 4
```

With house 1 first the chain 1, 2, 3 takes three days, one for each change of house, and bill 4 fits on day 2.

## Understand The Problem

- A house passes only its own bills.
- Bills of the same house in one chain pass in the same sitting.
- The rotation never skips a house, even one with nothing to do.

> **Note:** A circle of rules means `-1`, whatever the first house is.

## Coming Up With The Solution

### Example 1: three bills against the rotation

Take k = 3 and a chain of bills of houses 3, 2, 1. With house 1 first, bill 1 passes on day 3, bill 2 must wait until day 5, and bill 3 until day 7. With house 3 first, the days are 1, 3 and 5, so 5 days.

**Why this example?** It shows that the wait between two bills depends on the rotation, and that the first house changes the answer.

### Brute force

Go day by day and pass what you can, looking through all bills each day. A long chain needs about 200000 days, so this is billions of steps.

### Optimal

Passing a bill early never hurts. Fix the first house. Bill v can pass on the first day of its house that is not before the latest day of the bills it needs: add `(h - first - ready) mod k` to that day, counting days from 0. Process bills in topological order. Try all k ≤ 8 first houses and keep the earliest finish. If the order misses a bill, there is a circle.

## Writing The Solution

Read the input, call `planSittings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:bills-through-rotating-houses-run]]

The time complexity is O(k · (n + m)) and the extra space is O(n + m).

Common mistake: counting only how often the house changes along a chain. The rotation makes you pass through the other houses too.

**A fixed rotation turns waiting into one remainder.**
