## Problem

**For every junction, find the chance that the wandering wagon ends in a workshop.**

```text
Input       Output
5           1 249561089 499122177 748683265 0
1 0 0 0 2
1 2 3 4
```

On the line, each plain junction is the average of its two neighbours, so the values fall evenly from 1 to 0.

## Understand The Problem

- Sheds are fixed: workshop is 1, scrap is 0.
- A plain junction moves to each neighbour with equal chance.
- Every start gets its own answer.

> **Note:** This is an absorbing Markov chain: states are junctions, sheds are states you never leave.

## Coming Up With The Solution

### Example 1: a plain junction with a shed on each side

Take a line workshop, plain, plain, scrap, and call the plain values x and y. Then x = (1 + y)/2 and y = (x + 0)/2. So x = 1/2 + x/4, which gives x = 2/3 and y = 1/3.

**Why this example?** The two unknowns depend on each other, so there is no simple order to compute them.

### Brute force

Solve all n equations with Gaussian elimination. It costs about n^3 steps, hopeless for 50000.

### Optimal

Each junction has one link upwards, so keep x(v) = A(v) + B(v) x(parent). Sheds give B = 0. For a plain junction with d neighbours, d x = x(parent) + sum over children of (A + B x). Move the x terms left: (d - sum B) x = x(parent) + sum A. So B = 1/(d - sum B) and A = B times sum A. The divisor is positive as a real number, because each child B is at most 1 and there is a parent too; the root works because some shed exists. Parents have smaller numbers, so one backward pass finds A and B, and one forward pass finds every value.

## Writing The Solution

Read the input, call `workshopChance`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-lost-wagon-workshop-chan-run]]

The time complexity is O(n log P) and the extra space is O(n).

Common mistake: using d as the divisor, which ignores that the wagon can come back from a child.

**On a tree, solve equations by writing each node in terms of its parent.**
