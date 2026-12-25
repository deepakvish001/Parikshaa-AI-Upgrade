## Problem

**Choose villages for stalls to earn the most, with at most one stalled neighbour for each stall, and then use the fewest stalls.**

```text
Input     Output
4         13 3
4 5 5 4
1 2
2 3
3 4
```

The line has earnings 4, 5, 5 and 4. Two neighbouring stalls are allowed, three in a row are not. So the best is 13 with 3 stalls.

## Understand The Problem

- `u` and `v` list the ropeways; together they form a tree.
- A pair of neighbouring stalls is allowed; a chain of three is not.
- Stalls that earn 0 are never needed.

> **Note:** Comparing pairs (earning, stalls) is the same as comparing `earning · 100000 − stalls`, because there are fewer than 100000 villages.

## Coming Up With The Solution

### Example 1: a small star

Take a centre earning 6 with three leaves earning 4 each. All three leaves give 12 with 3 stalls, since they are not neighbours of each other. The centre and one leaf give 10. So the answer is 12 with 3 stalls.

**Why this example?** It shows that the richest village is not always taken.

### Brute force

Try all sets of villages and check each. That is `2^n` sets, impossible for 30000 villages.

### Optimal

Root at village 1 and compute three values for every village. `none`: no stall here, so every child takes its best of all three states. `alone`: a stall here and none in the children, so every child is in state `none`. `paired`: a stall here and exactly one stalled child. That child must be in state `alone`, because it gets its one neighbour from us. So `paired = alone + max(alone(c) − none(c))`. The answer is the best of the three at the root.

## Writing The Solution

Read the input, call `bestStalls`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tea-stalls-with-one-partner-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: letting the chosen child already have a partner, which makes a chain of three.

**When a choice limits how many neighbours may be chosen, make the number already used part of the state.**
