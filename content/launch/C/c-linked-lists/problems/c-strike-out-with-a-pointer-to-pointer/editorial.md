## Problem

**How do you remove and free every node with one pin, including nodes at the front?**

```text
Input       Output
5 2         3 2
7 3 7 7 9   0 2
7 4         2 5
```

Pin 7 sits at places 1, 3 and 4, so three parcels leave and two stay. Pin 4 matches nothing. The tags left are 2 and 5.

## Understand The Problem

- Each query works on the chain left by the earlier ones.
- `head` is passed by address, because the first pointer itself may change.
- Every removed node must be freed exactly once.

> **Note:** after a removal the same link already leads to a new node, which may match too.

## Coming Up With The Solution

### Example 1: two matches in a row at the front

Take pins 6, 6, 2 and close 6. `link` is the head pointer and its node matches, so the head now points to the second node and the first is freed. `link` has not moved, and its node matches again, so it is removed the same way. Now the node has pin 2, so `link` moves to its `next`, which is `NULL`.

**Why this example?** it shows the head case and neighbours that both match.

### Brute force

Copy the surviving nodes into an array for every pin and rebuild all the links. The time is the same, but it needs extra memory and more code.

### Optimal

Let `link` hold the address of the pointer that leads to the current node: first `head` itself, later the `next` field of the last node that stayed. If the node matches, store its `next` in `*link`, free the node and count it. Otherwise set `link` to the address of its `next`. One loop handles the head, the middle and the tail.

## Writing The Solution

Read the input, call `strike`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n) and the extra space is O(1).

Common mistake: advancing after a removal, which jumps over the node that just slid into place.

**Change the link, not the node before it, and the first node stops being special.**
