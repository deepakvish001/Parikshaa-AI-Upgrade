## Problem

**For each shut channel, count the gates that lose their route from gate 1.**

```text
Input   Output
6 3     3 1 2
2 1
2 3
2 4
5 1
6 5
1 2 4
```

Gate 1 feeds 2 and 5. Gate 2 feeds 3 and 4, and gate 5 feeds 6. Channel 1 (2-1) dries gates 2, 3, 4, channel 2 (2-3) dries gate 3, and channel 4 (5-1) dries 5 and 6.

## Understand The Problem

- Channel numbers follow the input order, starting at 1.
- Only the gate farther from gate 1 and what hangs under it go dry.
- Plans do not pile up.

> **Note:** There is one route to each gate, so shutting a channel on it cannot be bypassed.

## Coming Up With The Solution

### Example 1: a channel in the middle of a line

Take gates in a line 1-2-3-4-5 and shut the channel 2-3. Water reaches 1 and 2 only. Gates 3, 4 and 5 are dry, so the answer is 3. Gate 3 has subtree size 3, the same number.

**Why this example?** It shows that the whole tail goes dry, not only the neighbour.

### Brute force

For every plan, spread water from gate 1 over the open channels and count what is left. With 50000 plans and 50000 gates this is billions of steps.

### Optimal

Root at gate 1. Go through the gates in reverse breadth-first order and add each size into its feeder. Now `size` of a gate counts itself and all gates fed through it. For a channel, take the end whose parent is the other end.

## Writing The Solution

Read the input, call `dryGates`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:shut-channel-how-many-gates-go-run]]

The time complexity is O(n + q) and the extra space is O(n).

Common mistake: assuming the second number of a channel is the lower gate.

**Cutting a tree edge removes exactly one subtree.**
