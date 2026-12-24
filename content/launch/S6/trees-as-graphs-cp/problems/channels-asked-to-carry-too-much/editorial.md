## Problem

**Count channels whose downstream demand is more than their capacity.**

```text
Input       Output
5           0
1 2 3 4 5
1 2 13
2 3 7
2 4 4
1 5 6
```

The loads are 9, 3, 4 and 5 against capacities 13, 7, 4 and 6. Channel 2-4 is exactly full, which is allowed.

## Understand The Problem

- A channel is loaded by every village on the far side from village 1.
- Village 1 loads no channel.
- Only strictly larger than capacity counts.

> **Note:** Capacities are per channel, so each channel has its own limit.

## Coming Up With The Solution

### Example 1: one branch that overflows

Take villages with needs 2, 3, 4 in a line 1-2-3, with capacities 6 and 5. The lower channel carries 4, fine. The upper carries 3 + 4 = 7, more than 6. The answer is 1.

**Why this example?** The upper channel fails only because of the village two steps below, so looking at one neighbour is not enough.

### Brute force

Cut each channel in turn and add the needs of everything cut off. With 40000 channels this is about a billion steps.

### Optimal

Visit villages from the farthest to the nearest. When a village is reached, its total is complete: compare it with the capacity of the channel to its parent, then add it to the parent. Use a 64-bit sum to be safe.

## Writing The Solution

Read the input, call `overloaded`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:channels-asked-to-carry-too-mu-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: comparing with `>=`, or using only the need of the village next to the channel.

**The flow on a tree edge is the sum of the subtree under it.**
