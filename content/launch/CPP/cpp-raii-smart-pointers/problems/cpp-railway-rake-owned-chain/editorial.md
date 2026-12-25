## Problem

**How do you keep two chains of coaches where every coach has one owner, and move coaches between them?**

```text
Input   Output
5       1 4 4 1
2 1 4   2 4 7 2
2 1 7   1 9 9 3
2 2 9   3 4 9 3
6 1 2   3 9 4 3
4 1     rake 9 7 4
        rake
```

Coupling moves the head pointer of rake 2 into the last coach of rake 1. Nothing is created, so three coaches exist. Reversing turns each link around.

## Understand The Problem

- `Coach::alive` must match the coaches in both rakes together.
- `couple` empties the other rake, and it can be used again.

> **Note:** the tail pointer is only a viewer; it owns nothing.

## Coming Up With The Solution

### Example 1: reverse, then add at the back

Coaches 1, 2, 3. Reverse gives 3, 2, 1 and the old head, coach 1, becomes the tail. Add 4 at the back: it hangs on coach 1, giving 3, 2, 1, 4.

**Why this example?** a tail left on coach 3 would hang 4 there and destroy 2 and 1.

### Brute force

Store the numbers in a `vector` and rebuild the coaches after each change. The output of numbers is right, but new coaches are made and the point of ownership is lost.

### Optimal

Keep `head` as `unique_ptr`, a raw `tail` and a length. To reverse, take `next` out of the front node, attach the finished part to it, and repeat. To remove, walk a pointer to the owning link and replace that link with the node's `next`. Set the tail anew in `reverse`, `removeAll` and `couple`. The destructor removes from the front in a loop, so a long chain does not recurse.

## Writing The Solution

Make one `Rake`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q^2) and the extra space is O(q).

Common mistake: forgetting the tail after `reverse` or `couple`, which shows only at the next `addBack`.

**Move the owner, then fix the watchers.**
