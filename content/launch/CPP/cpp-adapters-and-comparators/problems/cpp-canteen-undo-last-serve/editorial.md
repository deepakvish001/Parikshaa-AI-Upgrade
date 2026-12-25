## Problem

**How do you serve the quickest order first and still be able to take serves back, latest first?**

```text
Input   Output
8       2
1 7     2
1 3     2
2       1
3       1
2       2
2
3
3
```

Order 2 needs 3 minutes, so it is served before order 1. The undo returns it to the waiting orders, and the next serve picks it again. After both are served, the two undos give 1 and then 2.

## Understand The Problem

- A token never changes, even when an order comes back.
- Undo goes back one serve at a time, as far as there are serves.
- An undone serve cannot be undone a second time.

> **Note:** a returned order competes with all the orders that arrived meanwhile.

## Coming Up With The Solution

### Example 1: an old order against a new one

Order 1 needs 6 minutes and is served. Order 2, needing 4, arrives. Undo brings order 1 back. Now the heap holds both, and serving picks order 2 first and order 1 after it.

**Why this example?** the returned order does not jump to the front; it follows the same rule as everyone.

### Brute force

Keep the waiting orders in a `vector` and search or sort it at every serve. With 90000 lines this repeats work over tens of thousands of orders again and again.

### Optimal

Use two containers. A `priority_queue` of `Order` with a comparator that says "more minutes, or equal minutes and a larger token, goes later" holds what waits. A `stack` holds what was served, so its top is always the latest serve. Serve moves one order from the heap to the stack; undo moves one from the stack to the heap. Both check `empty()` first. Every operation costs at most a logarithm.

## Writing The Solution

Make one `Counter`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q log q) and the extra space is O(q).

Common mistake: remembering only the last served token, so a second undo has nothing to give.

**A heap answers "what is smallest", a stack answers "what was last".**
