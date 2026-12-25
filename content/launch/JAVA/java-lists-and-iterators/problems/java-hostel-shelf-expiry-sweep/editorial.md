## Problem

**How do you take every old packet out of one list, in place?**

```text
Input   Output
4       1
A 9     9 7
A 2
A 7
S 5
```

The shelf is `9 2 7` and today is `5`. Only `2` is smaller, so one packet goes and `9 7` stays.

## Understand The Problem

- A packet with last good day equal to `today` stays.
- The same list is used later, so a new list is not enough.
- The order of the other packets does not change.

> **Note:** a for-each loop is an iterator that you cannot see.

## Coming Up With The Solution

### Example 1: two old packets next to each other

The shelf is `1 2 8` and today is 5. An index loop removes `1` at index 0; `2` slides into index 0, the loop moves to index 1 and never checks `2`. With an iterator, `next` gives `1`, `it.remove()` takes it out, and the next `next` gives `2`, which also goes. Left: `8`.

**Why this example?** neighbours are exactly where the simple loop goes wrong.

### Brute force

Collect the good packets in a new list, clear the shelf and add them back. It works, but needs a second list for something the list can do itself.

### Optimal

An `Iterator` keeps its own place in the list. `it.remove()` deletes the element that the last `next` returned and fixes that place, so nothing is skipped. If you change the list directly while an iterator is open, the next `next` throws `ConcurrentModificationException`. `shelf.removeIf(d -> d < today)` does the same walk for you; to count, take the size before and after.

## Writing The Solution

Read the input, call `sweep`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * q) and the extra space is O(q).

Common mistake: writing `shelf.remove(day)` inside `for (Integer day : shelf)`.

**While an iterator is walking, only the iterator may remove.**
