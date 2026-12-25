## Problem

**How do you add, drop and move nodes of a doubly linked list so that both directions stay correct?**

```text
Input   Output
6       1 3
A 1 0   1 3
A 2 1   3 1
A 3 0
M 3 2
P
D 2
```

Shot 1 is added, then 2 after it, then 3 at the front, giving 3, 1, 2. Moving 3 after 2 gives 1, 2, 3, so `P` shows 1 and 3. Dropping 2 leaves 1, 3.

## Understand The Problem

- `y = 0` means the front of the list.
- The list is read from both ends, so every `prev` must be right too.
- A move after itself changes nothing.

> **Note:** the program gives you the node's address at once, so no searching is needed.

## Coming Up With The Solution

### Example 1: moving the last shot to the front

Take 4, 5, 6 and move 6 to the front. Taking 6 out makes 5 the tail and sets the `next` of 5 to `NULL`. Inserting at the front sets `6->next` to 4, `4->prev` to 6 and the head to 6. From the front we read 6, 4, 5, and from the back 5, 4, 6.

**Why this example?** it changes the tail and the head in one operation.

### Brute force

An array of ids works, but each operation must search and shift up to thirty thousand elements, so the worst case is near a billion steps.

### Optimal

A node has at most two neighbours. To remove it, join them to each other; where one is missing, move `head` or `tail` instead. To insert after `at`, first remember the node that follows, set the new node's two pointers, then fix both sides in the same way. A move is these two steps together, skipped when `x == at`. Each operation takes constant time.

## Writing The Solution

Read the input, call `move_after`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(n).

Common mistake: updating `next` pointers only, so the list looks right from the front and wrong from the back.

**For every forward link you change, change the backward link too.**
