## Problem

**List every pipe whose capping leaves a network that one walk can cover pipe by pipe.**

```text
Input   Output
5 5     3
1 2     2 3 5
2 3
3 1
3 4
4 5
```

In the triangle with a two-pipe tail, pipes 2, 3 and 5 keep the rest connected with exactly two odd joints.

## Understand The Problem

- A joint is odd when an odd number of pipe ends meet there.
- A loop adds two ends to its joint, so capping it changes no parity.
- Joints with no pipes do not matter.

> **Note:** One walk over all pipes exists exactly when the pipes are connected and at most two joints are odd.

## Coming Up With The Solution

### Example 1: a square with one diagonal

Take the square 1-2-3-4-1 and the pipe 1-3. Joints 1 and 3 are odd. Cap 1-3 and nothing is odd, so it works. Cap 1-2: joint 1 becomes even and joint 2 odd, leaving two odd joints and a connected rest, so it works too. Here every pipe works.

**Why this example?** It shows that only the two ends of the capped pipe change.

### Brute force

Cap each pipe, recount degrees and search the network. That is about `m` times `n + m` steps, which is billions.

### Optimal

Count the odd joints once. Capping `u-v` changes the count by plus or minus one for each end. For connectivity, run one depth-first search to find parts and bridges. With one part, a pipe is fine if it is not a bridge, or if one end has degree 1. With two parts, it must be the only pipe of its part. With more parts, nothing works.

## Writing The Solution

Read the input, call `cappablePipes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:which-test-stand-pipe-to-cap-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: Rejecting all bridges, or forgetting the network that is already in two parts.

**For a delete-one-edge question, ask what each edge changes locally and what it changes globally.**
