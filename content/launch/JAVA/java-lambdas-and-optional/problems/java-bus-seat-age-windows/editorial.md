## Problem

**How can one counting method serve many different yes or no questions about the riders?**

```text
Input        Output
10 20        2
15 30        2
4 4          1
5 12 18 25   3
in
out
both
any
```

Window A is `10` to `20`, so two ages are inside it and two are outside. Window B is `15` to `30`; only `18` fits both.

## Understand The Problem

- Both ends of a window are included.
- Riders are list entries, so two riders of the same age count twice.

> **Note:** the combined rules are built for you from your two windows.

## Coming Up With The Solution

### Example 1: one loop, two rules

Take the ages `3, 40, 40, 71`. The rule `between(40, 70)` answers no, yes, yes, no, so the count is `2`. Its `negate()` answers yes, no, no, yes, so that count is `2` as well. The loop did not change; only the rule did.

**Why this example?** the two `40` riders must both be counted.

### Brute force

Write four loops, each with its own long condition. It works, but every new question needs another loop, and a change to a window has to be made in several places.

### Optimal

A `Predicate<Integer>` is a lambda that returns a `boolean`. The counting method takes it as a parameter and calls `test` once for each entry. `between` returns such a lambda holding its own `lo` and `hi`. Java then gives `negate`, `and` and `or` for free, each returning a new predicate.

## Writing The Solution

Read the input, call `between`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n) and the extra space is O(n).

Common mistake: leaving out one end of the window, or removing repeated ages before counting.

**Pass the question into the loop, not the loop into every question.**
