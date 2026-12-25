## Problem

**Reverse each full group of `k` nodes, where the groups are counted from the tail.**

```text
Input       Output
5 2         8 6 3 9 1
8 3 6 1 9
```

With 5 trolleys and `k = 2` one trolley is left over at the front. The pairs `3 6` and `1 9` turn into `6 3` and `9 1`.

## Understand The Problem

- Only full groups are reversed.
- The leftover has `n mod k` nodes and is always at the front.
- With `k` larger than `n` there is no full group.

> **Note:** Counting from the head would put the short group at the tail, which gives a different chain.

## Coming Up With The Solution

### Example 1: seven nodes in groups of three

Take `4 7 2 8 5 1 3` and `k = 3`. There are 7 nodes, so 1 node stays at the front. The group `7 2 8` becomes `8 2 7`, and `5 1 3` becomes `3 1 5`. The chain is `4 8 2 7 3 1 5`.

**Why this example?** The leftover is one node, so a head-first grouping would give a very different answer.

### Brute force

Put the values in an array and reverse blocks from the back. It is O(n) but needs O(n) extra memory and never changes a link.

### Optimal

The borders are fixed once you know `n`: skip `n mod k` nodes, then every next `k` nodes form a group. Keep `before`, the node ahead of the group, and `tail`, the group's first node. Take the node after `tail`, unlink it and put it right after `before`. Do this `k - 1` times, then `before` moves to `tail`. A dummy node handles a group that starts at the head.

## Writing The Solution

Read the input, call `reverseFromTail`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-reverse-crates-from-ta-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: reversing the leftover front nodes too, or restarting from the head for every group.

**Count first; then the tail-based groups become ordinary groups after a short skip.**
