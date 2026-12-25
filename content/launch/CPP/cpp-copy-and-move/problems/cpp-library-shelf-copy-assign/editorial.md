## Problem

**How do you replace the array of an existing shelf safely, even from itself?**

```text
Input     Output
2 2       3 9 2 3
3 1 2 3   3 1 2 3
1 7
1 2 1
4 1 0 9
```

`shelf 2 = shelf 1` gives shelf `2` its own `1 2 3`, although it held only one book. The later write changes position `0` of shelf `1` alone.

## Understand The Problem

- Assignment works on a shelf that already exists and owns an array.
- Counts can differ, so the array must be replaced.
- The result of `a = b` is `a` itself.

> **Note:** in `a = a` the source and the target are one object, so freeing first destroys the source.

## Coming Up With The Solution

### Example 1: a shelf assigned to itself

A shelf holds `4 2`. Running `s = s`, the operator makes a new array, copies `4 2` into it from the old one, frees the old one and keeps the new one. The shelf still reads `4 2`.

**Why this example?** the old array lived until the copy was finished.

### Brute force

First copy the source into a spare `vector`, free the shelf's array, allocate again and copy from the spare. It is correct but copies twice.

### Optimal

Allocate `other.count` slots, copy the books, then `delete[]` the old array, store the new pointer and count, and `return *this`. No special test for self assignment is needed with this order. Returning a reference lets `a = b = c` and `(a = b).set(...)` act on real shelves. Each assignment costs as many steps as the source has books.

## Writing The Solution

Make one `Shelf`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * c) and the extra space is O(m * c).

Common mistake: deleting the old array first, or returning a `Shelf` by value, so that a write on the result goes into a temporary.

**Get the new thing ready before you let go of the old one.**
