## Problem

**Find the size of the biggest subtree in which every lantern has two sides of nearly equal drop.**

```text
Input               Output
8                   4
1 2 3 4 5 -1 -1 7
```

Lantern 2 has drops 2 and 1, and every lantern under it is fine, so its part of 4 lanterns is level. The top lantern has drops 3 and 1, so the whole hanger is not level.

## Understand The Problem

- A part must include everything below its first lantern.
- Level must hold at every lantern inside, not only at the first one.
- The answer is a count of lanterns.

> **Note:** Two equal drops at the first lantern do not make a part level.

## Coming Up With The Solution

### Example 1: equal drops, uneven insides

Take `1 2 3 4 -1 -1 5 6 -1 -1 7`. Both sides of the top lantern have drop 3, so the top looks fine. But lantern 2 has drops 2 and 0, and so does lantern 3 on its other side. So neither is level, and the top is not either. The largest level parts have 2 lanterns.

**Why this example?** It catches a solution that looks only at the first lantern of a part.

### Brute force

Take every lantern in turn, measure and check everything below it, and count the lanterns. On a long line this is O(n^2) or worse.

### Optimal

Work from the bottom up. Each call returns two numbers: the drop of its part, or -1 when that part is not level, and the number of lanterns in it. A part is level when both sides are not -1 and their drops differ by at most 1. Only then compare its size with the best. Sizes are added even for parts that are not level. One visit per lantern gives O(n).

## Writing The Solution

Read the input, call `largestLevelPart`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:biggest-level-part-of-lantern-run]]

The time complexity is O(n) and the extra space is O(h), h is the height.

Common mistake: checking only the two drops at a lantern and forgetting whether the parts below passed.

**Send a failure upwards, so it is never checked twice.**
