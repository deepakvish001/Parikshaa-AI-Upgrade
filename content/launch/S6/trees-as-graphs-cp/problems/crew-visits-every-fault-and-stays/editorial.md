## Problem

**Find the shortest drive from the depot that visits every fault and ends anywhere.**

```text
Input   Output
6 1 3   24
3 5 4
1 2 2
2 3 3
2 4 4
1 5 6
5 6 9
```

The route to joint 5 costs 6 m, to joint 3 it is 5 m, to joint 4 it is 6 m. The van goes down the branch to 3 and 4 and back, then to 5: 24 m.

## Understand The Problem

- Only cables on a route to some fault are ever needed.
- With a return each needed cable is driven twice.
- Ending at a fault saves the way home from it.

> **Note:** A tree has one route between two joints, so the needed cables cannot be avoided.

## Coming Up With The Solution

### Example 1: two faults on two branches

Take depot 1 with cables to 2 of 3 m and to 3 of 10 m, faults at 2 and 3. With a return it is 26 m. Finishing at joint 3 saves 10 m, so 16 m. Finishing at 2 would save only 3 m.

**Why this example?** It shows that the best last fault is the farthest one.

### Brute force

For every cable, search the part beyond it for a fault. That is about n squared steps, far too slow for 40000 joints.

### Optimal

Root at `s` and get distances. From the farthest joints upward, mark a joint if it or anything below it is faulty. Add twice the cable above every marked joint. Subtract the largest distance among the faults.

## Writing The Solution

Read the input, call `crewMetres`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:crew-visits-every-fault-and-st-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: subtracting the distance to the farthest joint even when it has no fault.

**Draw the tour with return, then remove the longest way home.**
