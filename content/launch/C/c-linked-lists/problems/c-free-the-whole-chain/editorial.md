## Problem

**How do you shorten or remove a list and give back every node that falls away?**

```text
Input   Output
2 4     1 5
A 1 5   2 6
A 1 6   3 7
A 2 7   2 5
K 1 1   left 0
```

After three additions, three blocks are in use. Keeping one stop of route 1 drops the node with code 6, so two blocks remain and the route ends at 5.

## Understand The Problem

- A node that is cut off but not dropped stays counted.
- Each route is its own list.

> **Note:** freeing the head alone frees one node, not the list behind it.

## Coming Up With The Solution

### Example 1: keeping two of four

Take stops 4, 1, 7, 2 and keep two. Walk to the second node, the one with 1. The tail starting at 7 must go. Save the node after 7, drop 7, then drop 2; its saved `next` is `NULL`, so the loop ends. Finally set the link of node 1 to `NULL`. Two blocks are still in use.

**Why this example?** the tail has more than one node, so a single drop is not enough.

### Brute force

Copy the first `k` stops into new nodes and drop the whole old list. It is correct but wasteful.

### Optimal

Write one loop that frees a chain: remember `p->next`, give `p` to `drop_stop`, continue with the remembered pointer. For `k == 0` run it on the head and return `NULL`. For larger `k` walk at most `k - 1` links. If you are still on a node, run the loop on its `next` and set that link to `NULL`, so nobody can follow it into freed memory.

## Writing The Solution

Read the input, call `keep_first`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * q) and the extra space is O(q).

Common mistake: writing `p = p->next` after dropping `p`, which reads memory that was given back.

**Save the next pointer, free the node, then move.**
