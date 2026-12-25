## Problem

**Sort the queue with the fewest "these people go to the back" calls.**

```text
Input         Output
6             2
5 6 3 4 1 2   001100
              000011
```

The blocks are {1,2}, {3,4} and {5,6}. Their numbers 0, 1, 2 need two binary digits, so two whistles.

## Understand The Problem

- A group keeps its own order when it moves back.
- The string is indexed by token number, not by place in the queue.
- A sorted queue needs `0` whistles.

> **Note:** The output size is about `16n` characters, so it stays small.

## Coming Up With The Solution

### Example 1: three blocks in seven people

Queue `6 3 4 1 7 5 2`. Token 2 stands behind 1, but 3 is ahead of 2, 5 is ahead of 4, and 6 is ahead of 5. Blocks: {1,2}, {3,4}, {5}, {6,7}, numbered 0 to 3. Two whistles are enough.

**Why this example?** It shows that a block need not stand together; it only needs the right order.

### Brute force

Try every group for the first whistle, then the second, and so on. With `2^n` groups each, this dies near 8 people.

### Optimal

Record for each person a string: did he step out at whistle 1, at whistle 2, ... People who stepped out later end up behind, and equal records keep the old order. So the final queue is the people sorted by record (last whistle counts most), ties by old place. Consecutive tokens that stand in the wrong order need different records. Cutting `1..n` at those points gives `k` blocks, and records must grow from block to block, so `2^t ≥ k`. Giving block `b` the binary digits of `b` reaches this bound.

## Writing The Solution

Read the input, call `whistlePlan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:jalebi-queue-whistle-step-back-run]]

The time complexity is O(n log n) and the extra space is O(n log n).

Common mistake: sending one block back per whistle. It works but needs `k − 1` whistles.

**Each whistle is one binary digit of where a person belongs.**
