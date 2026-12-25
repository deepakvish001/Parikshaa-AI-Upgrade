## Problem

**Turn the line around by changing links, and return the new front.**

```text
Input          Output
5              19 4 30 7 12
12 7 30 4 19   12 7 30 4 19
```

The line is 12, 7, 30, 4, 19. Turned, it starts with 19 and ends with 12. The second walk starts at the new back, 12, and reads towards the front, so it shows the old order.

## Understand The Problem

- `head` is the node at the front before the turn.
- A link of `0` means there is no node on that side.
- The program walks both ways, so both links of every node must be right.

> **Note:** Roll numbers stay with their nodes. Only the two links of a node can change.

## Coming Up With The Solution

### Example 1: a line of three

Nodes 1, 2, 3 stand in order. Node 1 has previous 0 and next 2. Swap them: previous 2, next 0. The old next is now in previous, so go to node 2. Its links 1 and 3 become 3 and 1. Go to node 3, whose links 2 and 0 become 0 and 2. Node 3 was visited last, so it is the new front.

**Why this example?** Three nodes have a first, a middle and a last one, and each kind must come out right.

### Brute force

Store all nodes in an array and write the links again from the back of the array. It is correct and fast, but needs extra memory for n nodes.

### Optimal

Look at any node after the turn. The student who was behind is now ahead, and the one who was ahead is now behind. So each node only has to swap `prv` and `nxt`. Start at the front. Swap, remember this node, and move to the old next node, which is now stored in `prv`. When the current node becomes 0, the remembered node is the new front. Nothing extra is stored.

## Writing The Solution

Read the input, call `reverseList`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-assembly-line-about-tu-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: after the swap, moving along `nxt`. That link now points backwards, so the loop ends after one node. Another slip is to change only `nxt` and forget `prv`.

**Reversing a two-way list is one swap in every node.**
