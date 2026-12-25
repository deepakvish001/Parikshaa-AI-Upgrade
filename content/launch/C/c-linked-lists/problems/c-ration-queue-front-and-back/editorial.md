## Problem

**How do you put a new node at the front, at the back or at a given place of a list?**

```text
Input   Output
3       7 7
B 7     3 7
F 3     3 9
B 9     3 7 9
```

7 arrives first, so it is both front and back. 3 pushes to the front, and 9 joins at the back, which gives 3, 7, 9.

## Understand The Problem

- Places are counted from 1 at the front.
- A place past the end is not an error: the person goes to the back.

> **Note:** every function returns the head, because an arrival may change it.

## Coming Up With The Solution

### Example 1: one of each

Start empty. `push_back` 5 gives 5. `push_front` 2 gives 2, 5. `insert_at` with `k = 2` and token 8 walks to the node at place 1, which is 2; the new node points to 5 and 2 points to the new node: 2, 8, 5. `insert_at` with `k = 1` and token 6 gives 6, 2, 8, 5.

**Why this example?** it uses all three functions and both cases of `insert_at`.

### Brute force

Keep only the head and walk the chain whenever a place or the end is needed. With 2000 arrivals that is at most a few million steps.

### Optimal

The front is easy: the new node points at the old head and becomes the head. At the back, walk to the node whose `next` is `NULL`. For place `k`, first handle `k == 1` and the empty list, since no node stands before the new one there. Otherwise walk to place `k - 1`, but never past the last node, so a large `k` ends at the back. Then set the new node's link first and the old link second.

## Writing The Solution

Read the input, call `insert_at`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * q) and the extra space is O(q).

Common mistake: writing `p->next = fresh` before the new node has copied the old `p->next`, which loses the rest of the queue.

**To insert, link the new node forward first, then link the list to it.**
