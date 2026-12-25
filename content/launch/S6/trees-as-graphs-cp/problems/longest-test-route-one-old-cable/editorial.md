## Problem

**Find the longest route that crosses at most one old cable.**

```text
Input      Output
6          16
1 2 10 1
2 3 4 0
1 4 9 1
4 5 3 0
1 6 2 0
```

The route 3 to 5 is 26 m but crosses the two old cables next to joint 1. With one old cable the best is 3-2-1-6 at 16 m.

## Understand The Problem

- `old` is per cable.
- The limit is on the whole route, not on each half.
- A single joint is a route of length 0.

> **Note:** The usual two-walk trick for the longest route does not respect the limit.

## Coming Up With The Solution

### Example 1: two arms that cannot both be old

Take joint 1 with arms to 2 of 8 m old, to 3 of 6 m old and to 4 of 1 m new. Joining the two old arms is not allowed. The best is 8 + 1 = 9.

**Why this example?** The longest two arms are both old, so the answer must use a shorter new arm.

### Brute force

Walk from every joint and stop at a second old cable. This is about n squared steps.

### Optimal

Root the tree. For each joint keep `none`, the longest way down with no old cable, and `one`, with at most one. A child cable turns these into a new arm. Join it with the earlier arms so that only one side has an old cable, then update. Go bottom up.

## Writing The Solution

Read the input, call `longestTest`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:longest-test-route-one-old-cab-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: joining two arms that each have an old cable.

**When a limit is small, keep one best value for each amount of the limit used.**
