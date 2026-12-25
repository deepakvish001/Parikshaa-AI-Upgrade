## Problem

**Which class copies deeply, survives a failed assignment and swaps without copying?**

```text
Input     Output
2 3       3 10 12 2
2 5       7
3 10      3 30
1 1 2     3 33
3 1 0 7
5 1 0
```

Store 1 becomes a copy of store 2, weights 10, 11, 12, while two arrays still exist. Then only store 1 changes its first sack to 7.

## Understand The Problem

- A failed assignment must leave the target as it was.
- A swap must cost the same for 1 sack and for 100000.

> **Note:** the count of arrays shows a leak at once.

## Coming Up With The Solution

### Example 1: a failed assignment

Store A holds 5 and 6, store B holds 40. `A = B` first builds a copy of B as the argument. If that request fails, `operator=` never starts and A still holds 5 and 6. If it works, A swaps with the copy, now holds 40, and the copy, holding 5 and 6, is destroyed at the end of the function.

**Why this example?** in both cases nothing is lost or leaked.

### Brute force

Swap with `SeedStore t = a; a = b; b = t;`. It is correct but copies three arrays of up to 100000 numbers for each of 30000 swaps, far too slow.

### Optimal

Write the copy constructor once. Write `swap` as a friend that exchanges the size and the pointer. Then `operator=` takes `SeedStore other` by value and swaps with it. Every failure happens while `other` is being built, before the target is touched. Self assignment needs no `if`.

## Writing The Solution

Make one `SeedStore`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) a swap, O(n) a copy and the extra space is O(k * n).

Common mistake: freeing the old array first and then calling `new`; when `new` throws, the store is already empty.

**Build the new thing first, then swap it in.**
