## Problem

**Add as few sorting machines as possible so that every busy office has one within r roads.**

```text
Input         Output
7 1           1
1 2 3 3 1 6
0001101
0000001
```

Office 7 is served by its own machine. Offices 4 and 5 are busy and both are one road from office 3, so one new machine at office 3 is enough.

## Understand The Problem

- Machines that already exist cost nothing.
- Distance is counted in roads.
- A quiet office never needs a machine.

> **Note:** Since `up[i] < i`, going from n down to 1 always handles every child before its parent.

## Coming Up With The Solution

### Example 1: a line with reach one

Take a line of 5 offices, all busy, with r = 1 and no machine. The deepest office waits; at office 4 it is exactly 1 below, so put a machine there. It serves 3, 4 and 5. Office 2 waits, and office 1 gets the second machine. The answer is 2.

**Why this example?** It shows why the machine goes as high as possible.

### Brute force

Try every set of offices, smallest first, and check distances. For 100000 offices there are far too many sets.

### Optimal

Keep for each office `wait`, the distance to the farthest busy office below that has no machine yet, and `near`, the distance to the closest machine below. If `wait + near` is at most `r`, that machine serves everyone waiting. Otherwise, if `wait` equals `r`, this is the last office that can help, so put a machine here. At the head office, place one if anything still waits. Then pass `wait + 1` and `near + 1` to the parent, keeping the maximum and the minimum.

## Writing The Solution

Read the input, call `newMachines`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:post-sorting-machines-within-r-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: placing a machine at the first busy office, instead of climbing as high as it can still reach.

**To cover a tree, wait until the last possible moment, going from the leaves up.**
