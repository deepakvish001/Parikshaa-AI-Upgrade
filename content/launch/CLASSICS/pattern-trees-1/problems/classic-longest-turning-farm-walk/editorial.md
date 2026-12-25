## Problem

**Find the most steps in a downward walk that goes left and right by turns.**

```text
Input   Output
6       3
2 3
0 4
0 0
5 6
0 0
0 0
```

The walk 1, 2, 4, 5 goes left, right, left, which is 3 steps. No walk in this tree turns more often.

## Understand The Problem

- A walk only goes from a junction to one of its two children.
- It may start anywhere, and either side may come first.
- The answer counts steps, not junctions.

> **Note:** A walk of one step is always a turning walk, so any tree with two junctions gives at least 1.

## Coming Up With The Solution

### Example 1: a walk that has to start again

Go from the gate left to A, then left to B, then right to C. The walk gate, A has 1 step. The step A to B is left again, so it starts a new walk of length 1 at A. The step B to C turns, so that walk has 2 steps.

**Why this example?** It shows that after a repeated side the last step is still usable.

### Brute force

From each junction walk down both ways. In a single turning line of 60000 junctions this is about 1.8 billion steps.

### Optimal

Every walk ends with some step, so it is enough to know, for each junction, the longest turning walk that ends there. Its last step is the step from the parent. If the parent was reached from the other side, take the parent's length plus 1. If from the same side, the length is 1. The gate has no last step, so its children get 1. Visit parents before children with your own queue, and keep the maximum.

## Writing The Solution

Read the input, call `longestZigzag`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-longest-turning-farm-w-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: restarting at 0 after a repeated side, or looking only at walks from the gate.

**Carry the direction and the length down the tree.**
