## Problem

**List the huts from the gate hut down to hut x.**

```text
Input                 Output
8                     10 8 3 6
10 8 12 3 4 -1 15 6
6
```

With the tree of sample 1, hut 6 is the left hut of hut 3. Hut 3 is under hut 8, which is under the gate hut 10. Read from the top, the way is 10, 8, 3, 6.

## Understand The Problem

- Each hut has one hut above it, except the gate hut.
- So there is exactly one way from the gate down to `x`.
- The input gives only left and right links, not the link upwards.

> **Note:** Searching downwards you do not know which side leads to `x`. Climbing upwards there is no choice at all.

## Coming Up With The Solution

### Example 1: a small fork

Take the tree `7 2 9 -1 5` with `x = 9`. The huts above are noted: 2 and 9 sit under 7, and 5 sits under 2. Start at 9, add it, step up to 7, add it. Above 7 there is nothing. Turned around, the answer is 7 9.

**Why this example?** The huts 2 and 5 are never touched by the climb. It shows that only the huts on the way enter the list.

### Brute force

For every hut in the forest, climb from `x` and check whether the hut is met. Then order the met huts by depth. This repeats the same climb again and again, up to 10^4 times 10^4 steps on a long line.

### Optimal

Go through the tree once, level by level, and write down the hut above each hut. Then climb from `x`: add the hut, move to the one above, and stop after the gate hut. The list runs from bottom to top, so reverse it. One pass over the tree and one climb make it O(n).

## Writing The Solution

Read the input, call `routeTo`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:forest-gate-to-ranger-hut-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: forgetting to reverse the list, or stopping one step early and losing the gate hut.

**To find a way down, remember the links up and walk it backwards.**
