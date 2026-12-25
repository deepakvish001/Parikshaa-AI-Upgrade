## Problem

**For each attachment, find the largest price among other farmers' attachments that share no hook point with it.**

```text
Input         Output
4 3           70 50 70 -1
1 2 4 7
1 2 3 4
50 70 20 90
```

Attachment 0 uses only hook 0, so hooks 1 and 2 are free. The attachments inside them cost 70 and 20, and both belong to other farmers. The answer is 70.

## Understand The Problem

- `a[i]` is the set of hook points written as bits.
- A partner has `a[i] & a[j] = 0`, that is, `a[j]` lies inside the free hooks.
- The owner of the partner must differ from `f[i]`.

> **Note:** A farmer can own many attachments, and several of them can be the most expensive ones in a set.

## Coming Up With The Solution

### Example 1: two hooks and three owners

Take prices 40 (farmer 1, hook 0), 30 (farmer 1, hook 1) and 10 (farmer 2, hook 1). For the set with both hooks, the best is 40 of farmer 1, and the best of another farmer is 10. Farmer 1 asking with no hooks used gets 10, not 30.

**Why this example?** The second largest price, 30, is useless here because it has the same owner as the largest.

### Brute force

Check every pair of attachments. With 50000 attachments that is 2.5 billion checks, which is too slow.

### Optimal

The partner's set must lie inside the complement of `a[i]`. So for every mask we want the best price over all its submasks. Keep three numbers per mask: the best price, its owner, and the best price of any other owner. Start from the attachments themselves. Then run the sum over subsets loop bit by bit, merging two states instead of adding. At the end look up the complement: use the best price if its owner is not you, else the other one.

## Writing The Solution

Read the input, call `bestPartner`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:best-borrowed-partner-attachme-run]]

The time complexity is O(n + 2^m · m) and the extra space is O(2^m).

Common mistake: keeping the two largest prices without looking at owners, or losing the old best when a new one takes its place.

**When one group is forbidden, the best two from different groups are enough.**
