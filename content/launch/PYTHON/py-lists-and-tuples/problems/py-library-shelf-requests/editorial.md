## Problem

**How do you change one shelf list as each request says?**

```text
Input        Output
2 3          3
gita atlas   4
ADD poems    3
PUT 1 code   code atlas poems
DROP gita
```

The shelf starts as `gita atlas`. Adding `poems` makes three books, putting `code` at index 1 makes four, and dropping `gita` leaves three.

## Understand The Problem

- The program reads the same list you were given, so the list itself must change.
- A request that finds nothing to take away changes nothing.

> **Note:** `remove` takes away only the first matching item.

## Coming Up With The Solution

### Example 1: a box of books

Start with `maths`. `BOX atlas atlas` with `extend` gives `maths atlas atlas`, three books. `DROP atlas` removes the left copy and leaves `maths atlas`. `PUT 9 gita` asks for a place past the end, and `insert` simply puts it at the end.

**Why this example?** it shows the difference between adding the books of a box and adding the box itself.

### Brute force

Build a fresh list by joining slices for every request, then copy it back into the shelf. It is correct at these limits, but it is long, and forgetting to copy it back loses the change.

### Optimal

A list already knows these moves. `append` adds one item at the end, `insert(i, x)` adds before index `i`, `extend` adds every item of another list, `pop()` removes the last item and `remove(x)` removes the first `x`. Check that the list is not empty before `pop`, and that `x` is in it before `remove`, because both raise an error otherwise.

## Writing The Solution

Read the input, call `handle`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n) and the extra space is O(n).

Common mistake: writing `shelf = shelf + books` inside the function. It only points the local name at a new list, and the caller still holds the old one.

**Methods change the list you were handed; `=` only changes what your name points at.**
