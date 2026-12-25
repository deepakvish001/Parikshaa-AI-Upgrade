## Problem

**Put every trunk under its owner's bed with as few carries as possible.**

```text
Input         Output
6             5
2 1 0 5 6 0
```

Beds 1 and 2 hold each other's trunks: a circle. Beds 4, 5 and 6 form a path ending at the empty bed 6. That is 4 wrong trunks plus 1 circle, 5 carries.

## Understand The Problem

- `t_i = i` means that trunk is home and never moves.
- A wrong trunk must be carried at least once.
- A circle of wrong trunks has no empty bed to begin with.

> **Note:** An empty bed exists, and after a circle is finished it is empty again, so it can serve the next circle.

## Coming Up With The Solution

### Example 1: one circle of two and one open path

5 beds hold 0 3 2 0 4. Trunks on beds 2 and 3 form a circle. Bed 5 has the trunk of student 4, whose bed is empty. Wrong trunks: 3, circles: 1, so 4 carries.

**Why this example?** It shows that only the circle pays an extra carry.

### Brute force

Search every arrangement step by step. It works only for a handful of beds.

### Optimal

From each wrong trunk, walk to its owner's bed and go on with the trunk there. Mark the beds you pass. If the walk comes back to its start, it is a circle: add 1. Add all this to the number of wrong trunks.

## Writing The Solution

Read the input, call `fewestCarries`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:hostel-trunks-wrong-beds-carri-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: adding one extra carry only once, or also for open paths.

**Each closed circle costs one more move than its size.**
