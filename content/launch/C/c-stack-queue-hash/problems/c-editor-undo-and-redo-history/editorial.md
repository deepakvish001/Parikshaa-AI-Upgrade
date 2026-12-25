## Problem

**How do you undo and redo edits when only the newest `h` can be remembered?**

```text
Input   Output
3 6     1 a
A a     2 b
A b     ab
U
P
R
P
```

U removes the added `b`, and R adds it back.

## Understand The Problem

- A change that is forgotten stays in the note for ever.
- A redone change counts as the newest change again.

> **Note:** `D` on an empty note is not a change, so it keeps the redo list.

## Coming Up With The Solution

### Example 1: a memory of two

With `h = 2`, type `m`, `n`, then `D`. The history holds "add n" and "cut n"; "add m" is gone. U puts `n` back, U removes it, and a third U does nothing, so `m` stays.

**Why this example?** it shows that the oldest entry leaves and the rest still work in reverse order.

### Brute force

Keep the history in an ordinary array and move every entry down when it is full. The answers are right, but with `h` near 100000 each new change moves 100000 entries.

### Optimal

A change needs only its type and one letter. Undo applies the opposite, redo applies it again. The undo side loses its oldest item and gains and loses its newest, so keep it in a circular array of size `h` with `start` and `kept`. Adding when full writes over the oldest slot and moves `start`. The redo side is a plain stack that a new change empties.

## Writing The Solution

Read the input, call `undo`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(h + q).

Common mistake: clearing the redo list inside the shared remember step, so the first redo destroys the rest.

**Remember changes, not copies, and let the ring forget the oldest.**
