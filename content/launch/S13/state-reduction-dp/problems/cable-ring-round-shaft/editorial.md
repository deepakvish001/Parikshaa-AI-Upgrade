## Problem

**Choose one hole in every panel so that holes and closed cable are cheapest.**

```text
Input       Output
3 5         8
2 1 3
4 1 9 3 5
2 8 1 7 6
9 6 5 1 2
```

The holes 4, 3, 4 cost 5, and the cable bends by one step at seams 1 and 2 for 2 + 1. All holes at height 4 would cost 3 + 7 + 1 = 11.

## Understand The Problem

- The last seam ties the end to the start, so the start height is part of the state.
- Seam prices differ, but they always grow evenly with the height difference.
- There may be 40000 start heights.

> **Note:** For one start, a pass up and a pass down over the heights moves the costs across a seam.

## Coming Up With The Solution

### Example 1: two rings that cross

One ring uses heights 1, 3, 1 and another 2, 2, 2. They cross twice. Take the lower hole in each panel: 1, 2, 1. Take the upper one: 2, 3, 2. The same holes are used, and with every bend at 1 the cable costs 4 before and 4 after.

**Why this example?** The two new rings keep the old starts 1 and 2, and they do not cross.

### Brute force

A separate search for every start takes `m` times the whole wall, about 5 billion steps for 3 panels.

### Optimal

At a seam, uncrossed pairs of heights never cost more than crossed ones. So for any two best rings, the lower holes and the upper holes also form best rings for the same starts. Solve the middle start and remember its ring. Rings for lower starts can stay on or below it, rings for higher starts on or above it. Do the same in both parts. In one round the parts overlap only on the border rings, so the round costs about `n · m`, and there are `log m` rounds.

## Writing The Solution

Read the input, call `cheapestRing`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cable-ring-round-shaft-run]]

The time complexity is O(n · m · log m) and the extra space is O(n · m).

Common mistake: closing the cheapest open route at the end.

**If best routes need not cross, one route cuts the work for all others.**
