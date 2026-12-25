## Problem

**How do you copy a web of objects, arrays, maps, sets and cards so that the copy has the same shape and touches nothing old?**

```text
Input                   Output
3 2                     3
O 2 books @1 again @1   O 2 books @1 again @1
A 2 7 @2                A 2 7 @2
O 1 back @0             O 1 back @0
1 5                     3
2 9                     O 2 books @1 again @1
                        A 3 7 @2 5
                        O 2 back @0 new 9
                        shared 0
```

The array under `books` is also under `again`, so the copy holds one new array in both places. The object inside it points back to the root, and in the copy it points to the new root. The pushed `5` and the key `new` show only in the copy.

## Understand The Problem

- "One copy each" matters as much as "a new copy": copying a shared array twice changes the shape.
- A map key or a set member can be a container, so it goes through the same function.
- The class of a card lives in its prototype.

> **Note:** `JSON.stringify` stops at a loop, and `structuredClone` returns a plain object in place of a card.

## Coming Up With The Solution

### Example 1: a ring of two shelves

Take shelf `P` with `next` pointing to shelf `Q`, and `Q.next` pointing back to `P`. Copying `P` creates an empty `P2` and records that `P` became `P2`. Its `next` leads to `Q`: an empty `Q2` is recorded the same way. Now `Q.next` is `P`, which is already recorded, so `P2` comes back at once. Both copies are filled and the ring is closed.

**Why this example?** without the record made before filling, the walk would go round for ever.

### Brute force

Keep a list of old and new pairs and scan it at every value. It is correct, but with up to 3000 entries and 500 containers it scans far more than it copies.

### Optimal

Write one function `copy(v)`. A number is returned as it is. A container that is in the `Map` returns its recorded copy. Otherwise make the empty twin (`[]`, `new Map`, `new Set`, or `Object.create` with the same prototype), record it, and only then copy every child into it. Every container is filled once.

## Writing The Solution

Read the input, call `deepClone`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + e) and the extra space is O(n).

Common mistake: copying the values of a map but putting the old keys into the new map; the copy then still holds old objects.

**Record the empty copy first, fill it second.**
