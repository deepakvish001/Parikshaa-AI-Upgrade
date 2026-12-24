## Problem

**Give the sum of the numbers at each depth of the tree.**

```text
Input       Output
5           5 11 11
5 9 2 7 4
```

The first joint draws 5 buckets. Below it are 9 and 2, so depth 1 gives 11. Below 9 are 7 and 4, so depth 2 gives 11.

## Understand The Problem

- Each number is the bucket count of one joint.
- `-1` means no pipe on that side.
- The answer has one total for every depth that has a joint.

> **Note:** A queue serves joints in the order of their depth, so one depth never mixes with the next if you count first.

## Coming Up With The Solution

### Example 1: a short line with one fork

Take `2 3 4 -1 1`. Depth 0 holds 2. Depth 1 holds 3 and 4, so 7. The only child below them is 1, the right child of 3, so depth 2 gives 1. Answer: 2 7 1.

**Why this example?** The last depth has just one joint, which checks that a short row is counted.

### Brute force

You can walk the tree in any way, remember the depth of each joint, and add into a table by depth. It works, but needs the depth passed around.

### Optimal

Put the first joint in a queue. While the queue is not empty, note how many joints it holds. That is one whole depth. Take out exactly that many, add their numbers, and push their children at the back. Store the total and repeat. Every joint enters and leaves once.

## Writing The Solution

Read the input, call `depthTotals`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:water-used-at-each-pipe-depth-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: reading the queue length again inside the loop. It grows while you push children, so two depths get mixed.

**Fix the size of the queue before you start a depth.**
