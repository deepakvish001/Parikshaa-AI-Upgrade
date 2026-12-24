## Problem

**Choose halts in walking order where every rise lies between `lo` and `hi`.**

```text
Input               Output
6 2 4               3
10 11 13 20 16 17
```

With rises from 2 to 4, the halts 10, 13, 17 work. No four campsites do.

## Understand The Problem

- Halts keep the walking order.
- The rise between neighbours has both a floor and a ceiling.
- Only the number of halts is printed.

> **Note:** A falling or flat step is never allowed, since `lo` is at least 1.

## Coming Up With The Solution

### Example 1: a lower end that is not the best one

Take rise 4 to 5 and heights 1, 2, 7, 11. Height 7 can follow 2 (rise 5) and gets 2. Height 11 can follow 7 (rise 4), giving 3.

**Why this example?** The smallest end of a length is not enough: a higher end may be the only one close enough.

### Brute force

Compare every campsite with all earlier ones. At 100000 campsites that is about 5 billion checks.

### Optimal

A halt at height `x` can only follow halts with heights from `x - hi` to `x - lo`, and it wants the longest chain among them. Sort the different heights and keep a segment tree of best lengths over them. Each campsite asks for one range maximum and then updates its own height. Both take `O(log n)`.

## Writing The Solution

Read the input, call `mostHalts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:campsite-hops-within-a-gain-ra-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: using the list of smallest ends. With a largest step it throws away ends that are still needed.

**When the previous value must lie in a range, ask a range maximum.**
