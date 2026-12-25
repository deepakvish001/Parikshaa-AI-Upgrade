## Problem

**How do you reverse every other bundle of a chain by changing only `next` pointers?**

```text
Input            Output
5 2              20 10 30 40 50
10 20 30 40 50   2 1 3 4 5
```

With `k = 2` the five reels split into three bundles. Bundle 1 turns into 20, 10. Bundle 2 stays 30, 40. Bundle 3 has one reel, so turning it changes nothing.

## Understand The Problem

- Bundles are counted from the front, starting at 1.
- The second output line shows the tags, so the nodes themselves must move, not only their codes.
- A short last bundle turns only when its number is odd.

> **Note:** the old first node of a turned bundle is its new last node, so it must be joined to whatever follows.

## Coming Up With The Solution

### Example 1: a short bundle at the end

Take codes 1 to 5 with `k = 3`. Bundle 1 holds 1, 2, 3 and is turned: the head link now points at 3, and node 1 is joined to node 4. The link pointer moves to node 1's `next`. Bundle 2 holds 4, 5 and is even, so the pointer only steps over them. Result: 3, 2, 1, 4, 5.

**Why this example?** it shows both kinds of bundle and the joint between them.

### Brute force

Put all node addresses in an array, reverse the right slices of the array, then set every `next` again. It takes linear time but needs an extra array as long as the chain.

### Optimal

Keep `struct node **link`, the place where the next bundle's first node must be written. For an odd bundle, reverse up to `k` nodes one by one, write the new first node into `*link`, join the old first node to the remaining chain, and move `link` to that node's `next`. For an even bundle, move `link` forward `k` times. Stop when `*link` is `NULL`. Every node is visited once.

## Writing The Solution

Read the input, call `turn_blocks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(1).

Common mistake: reversing a bundle and forgetting to join its new last node to the rest, which loses the whole tail.

**Before you reverse anything, know which link will point to the result.**
