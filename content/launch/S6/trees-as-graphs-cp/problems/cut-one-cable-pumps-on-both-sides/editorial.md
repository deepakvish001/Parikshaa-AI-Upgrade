## Problem

**Cut one cable so that both networks have a pump room and their loads differ as little as possible.**

```text
Input       Output
5           3 2
4 2 3 6 1
1 0 0 0 1
1 2
2 3
3 4
4 5
```

The loads from the lower end of each cable are 12, 10, 7 and 1. The differences are 8, 4, 2 and 14. All four cuts keep joint 1 on one side and joint 5 on the other, so cable 3 wins.

## Understand The Problem

- Cable numbers follow the input order.
- A side without any pump room makes the cut illegal, however balanced it is.
- The other side's load is the total minus the lower side's load.

> **Note:** The pump rule changes which cut wins, so balance alone is not enough.

## Coming Up With The Solution

### Example 1: the balanced cut that is banned

Take three joints in a line with loads 5, 1, 5 and pumps at joints 1 and 2. Cutting cable 1 gives 5 and 6, difference 1, with a pump on both sides. Cutting cable 2 gives 6 and 5, but joint 3 has no pump, so it is banned.

**Why this example?** Both cuts are equally balanced, yet only one is allowed.

### Brute force

Remove each cable, walk one side and total it. With 40000 joints this is more than a billion steps.

### Optimal

Root at joint 1. In reverse breadth-first order add load and pump count to the parent. For every cable take its lower end `x`. It is allowed when `rooms[x]` is at least 1 and less than the total. The difference is `abs(total - 2 * heavy[x])`. Keep the first smallest.

## Writing The Solution

Read the input, call `bestCut`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cut-one-cable-pumps-on-both-si-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: checking pumps only below the cut and forgetting the side that keeps joint 1.

**One pass of subtree sums can carry several numbers at once.**
