## Problem

**Which class owns an array and behaves well under all five special operations?**

```text
Input     Output
2 3       3 5 7 1
1 1 3 5   3 5 7 0 -1 -1 1
3 2 1     3 5 7 3 5 7 1
3 2 2     left 0
```

The new bag makes one array. Moving it to place 2 keeps that one array and leaves place 1 empty. The self move does nothing.

## Understand The Problem

- Copies make a new array, moves never do.
- The count of arrays after each step catches both a leak and a shared array.

> **Note:** a moved-from bag must still be a proper empty bag, because it is used again.

## Coming Up With The Solution

### Example 1: a move onto a full bag

Bag A holds 5, 6 and bag B holds 40. `A = std::move(B)` first frees A's two codes, then A takes B's pointer and the size 1. B gets a null pointer and size 0. One array exists, and `B = std::move(B)` afterwards leaves it that way.

**Why this example?** the old array of the target has no other owner, so it must be freed now.

### Brute force

Copy the codes in move assignment and delete the source array. It prints the same, but 25000 moves of 200000 codes are billions of copies.

### Optimal

The copy constructor allocates only when there is something to copy. Copy assignment builds a copy and move assigns it, so a failed `new` harms nothing. Both move functions take pointer and size and reset the source; move assignment first checks for itself and frees its own array.

## Writing The Solution

Make one `Mailbag`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) a move, O(len) a copy and the extra space is O(k * len).

Common mistake: leaving out the self check, so that `a = std::move(a)` deletes the only array and the codes are lost.

**For each of the five, ask who owns the array afterwards.**
