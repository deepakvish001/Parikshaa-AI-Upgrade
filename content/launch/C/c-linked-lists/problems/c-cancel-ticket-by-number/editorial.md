## Problem

**How do you remove nodes from a list by their value and by their place, and free each one?**

```text
Input     Output
4 2       2 5
5 8 3 8   1 5
T 8       held 1
S 2       5
```

`T 8` removes the second and the fourth node, so 5 and 3 stay. `S 2` then removes 3. One node is still held, the one with seat 5.

## Understand The Problem

- `T` removes all matches, `S` removes at most one node.
- The head may change, so both functions return it.

> **Note:** a node that is unlinked but not dropped is counted in `held`.

## Coming Up With The Solution

### Example 1: two matches in front

Take 2, 2, 7, 2 and cancel 2. The head holds 2: move to the next node and drop the old one. It holds 2 again: do the same. Now 7 is the head. Look ahead from 7: the next node holds 2, so 7 takes over its `next`, which is `NULL`, and the node is dropped. The list is just 7.

**Why this example?** it has matches at the head, one after another, and one at the tail.

### Brute force

Make a new list of the tickets that stay and drop the rest. It is correct but needs more code and more `malloc` calls.

### Optimal

First clear the front with a `while`, because a new head may match again. Then stand on a node `p` that stays and look at `p->next`. If it matches, remember it, set `p->next` to its `next`, and drop it, without moving `p`. Otherwise move on. For a place, treat `k == 1` alone; for other places walk to node `k - 1` and remove the next one only if it exists.

## Writing The Solution

Read the input, call `cancel_number`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n) and the extra space is O(n).

Common mistake: reading `gone->next` after `drop_ticket(gone)`; that memory is no longer yours.

**Unlink first, free second, and never read a freed node.**
