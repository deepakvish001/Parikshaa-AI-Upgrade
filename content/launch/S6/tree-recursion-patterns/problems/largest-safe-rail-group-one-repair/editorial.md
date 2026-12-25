## Problem

**Find the largest connected group of safe junctions when one unsafe junction may be repaired.**

```text
Input           Output
7               5
3 9 2 1 4 8 6
5
```

Wear 9 is over 5. Repairing it joins the top and the right junction with the two ends below the 9, giving 5.

## Understand The Problem

- Safe means wear at most w.
- A group must be connected.
- The repair is used at most once in a group.

> **Note:** A group need not include the entry junction.

## Coming Up With The Solution

### Example 1: the repair between two sides

Take `9 1 1` with w = 5. Alone, each safe junction is a group of 1. Repairing the top joins both, giving 3.

**Why this example?** An unsafe junction can join two sides, so it must use both no-repair sizes.

### Brute force

Repair each unsafe junction in turn and measure all groups. Correct, but 5000 unsafe junctions times 10000 junctions is 50 million steps.

### Optimal

Count every group at its highest junction. For a junction, keep `zero`, the best downward piece with no repair, and `one`, with at most one. A safe junction has zero = 1 + a0 + b0, and one = 1 + max(a1 + b0, a0 + b1), because the single repair goes to one side. An unsafe junction has zero = 0 and one = 1 + a0 + b0, since it takes the repair itself. The answer is the largest `one`.

## Writing The Solution

Read the input, call `largestSafeGroup`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:largest-safe-rail-group-one-re-run]]

The time complexity is O(n) and the extra space is O(h), h is the height.

Common mistake: adding a1 and b1 together, which repairs two junctions.

**Keep one value for each amount of the limited tool.**
