## Problem

**Choose at least L consecutive gates, optionally skip one, and maximise challans per minute.**

```text
Input     Output
4 3       5 1
5 5 0 1
1 1 4 1
```

Gates 1 to 3 have the length 3. Skipping gate 3, which costs 4 minutes and gives nothing, leaves 10 challans in 2 minutes.

## Understand The Problem

- `L` is the length of the stretch before the skip.
- The skip is optional and can be any gate, also the first or last.
- The answer is a reduced fraction.

> **Note:** A rate is not the average of rates; you must add challans and minutes first.

## Coming Up With The Solution

### Example 1: a hole in the middle

`L = 3`, gates `7/1, 0/8, 7/1`. Keeping all gives `14/10`. Skipping the middle gives `14/2 = 7`.

**Why this example?** The bad gate is inside a stretch of exactly `L`, the case that growing old choices does not create.

### Brute force

Try every stretch and every skip. With 50000 gates that is about 10^13 choices or more.

### Optimal

A rate `p/q` is reachable when some choice has `sum(a*q - b*p) >= 0`. Start at 0, find the choice with the largest sum, take its rate, repeat. For one round let `c = a*q - b*p` and scan the right end. A choice with a skip is one of three: the previous one plus the new gate; the last `L` gates without their smallest value, found by a deque; or the new gate skipped after a stretch of at least `L - 1` gates, found with the smallest prefix. Without skip use the smallest prefix too.

## Writing The Solution

Read the input, call `bestStretch`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:patrol-stretch-that-may-pass-o-run]]

The time complexity is O(n · I), I is the few rounds of the method and the extra space is O(n).

Common mistake: forgetting the window case, so a skip inside a short stretch is never made.

**Ratio becomes a sum test, and the skip becomes three small cases.**
