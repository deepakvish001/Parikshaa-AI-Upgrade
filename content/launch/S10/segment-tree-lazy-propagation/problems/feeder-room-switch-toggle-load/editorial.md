## Problem

**Toggle ranges of switches and report the ON load of a range.**

```text
Input     Output
4 5       12
5 2 7 4   11
1 0 1 0   0
2 1 4
1 2 4
2 1 4
1 1 3
2 1 2
```

Feeders 1 and 3 start ON and give 12. Pressing 2 to 4 gives the states 1 1 0 1 and 11. Pressing 1 to 3 gives 0 0 1 1, so feeders 1 and 2 give 0.

## Understand The Problem

- `on[i]` is the state at the start.
- Type 1 changes states and prints nothing.
- Type 2 looks at the states at that moment.

> **Note:** A press is not a set. The result depends on the old state of each switch.

## Coming Up With The Solution

### Example 1: a small board

Take loads 6, 1, 3 with states 0, 1, 0. The ON load is 1 and the total is 10. Press all three: the ON load becomes 10 - 1 = 9, which is 6 + 3. Press all three again and it is 1.

**Why this example?** It shows that a press needs only the total and the ON load, never the single switches.

### Brute force

Flip and add one feeder at a time. With 50000 feeders and 20000 entries this is about 1 billion steps.

### Optimal

Build a segment tree. A node stores the total load and the ON load. Toggling the whole node sets ON = total - ON and flips its pending bit. Before going to the children, apply the pending bit to both and clear it. Each entry visits O(log n) nodes.

## Writing The Solution

Read the input, call `feederLoad`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:feeder-room-switch-toggle-load-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: setting the pending mark to true. Two presses that wait together must cancel, so the bit is flipped.

**When a range change can be applied to a node's summary directly, leave the children for later.**
