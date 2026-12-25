## Problem

**For each seed, find the length of its final block and how many blocks share that final block.**

```text
Input     Output
7 4       2 3
cabdabe   2 3
3 3       7 22
5 5       7 22
1 1
4 5
```

In `cabdabe` the blocks `a`, `b` and `ab` occur twice and end as `ab`. Every other block occurs once and becomes the whole crystal: 25 different blocks minus 3 is 22.

## Understand The Problem

- A rule works only if all places agree, also the ones at the border of the crystal.
- Growing never loses a place, so the block keeps its number of places.
- The seed is one of the counted blocks.

> **Note:** Up to about 5 billion blocks can share one final block, so count in 64 bits.

## Coming Up With The Solution

### Example 1: a border that stops the growth

Take `xabyab`. After `a` there is always `b`, so `a` becomes `ab`. The first `ab` has `y` after it, but the second one stands at the end, so it gains nothing there. Before `ab` stand `x` and `y`. The final block is `ab`, reached by `a`, `b` and `ab`.

**Why this example?** Only one letter ever follows `ab`, and still it is not forced.

### Brute force

Grow every block step by step while looking at all its places. That is hopeless for 5 billion blocks.

### Optimal

Patterns of one automaton state have the same ends, so the front rule leads each to the longest pattern of the state. The end rule works when a transition goes to a state with the same number of places. That state has a longer longest pattern, so go through the states from long to short and copy the final state from the target. Add the size of each state to its final state. A seed is found from the prefix state of `r` by climbing the links with binary lifting.

## Writing The Solution

Read the input, call `growSeeds`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:seed-block-forced-growth-run]]

The time complexity is O(n + (n + q) log n) and the extra space is O(n log n).

Common mistake: growing because the state has only one transition. The last place may have no next layer.

**Equal numbers of places mean forced growth.**
