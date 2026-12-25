## Problem

**Which generic class remembers at most `c` entries and drops the one unused for the longest time?**

```text
Input   Output
2 6     -
P 5 1   -
P 8 2   -
P 5 3   5
P 9 4   none
G 5     2
G 8     2 0
```

After `5` and `8` are written, changing `5` does not move it. When `9` arrives, `5` is still the oldest and is removed, so reading it gives `none`.

## Understand The Problem

- `K` and `V` let one class store numbers and also words.
- A read of an existing key is a use; an update is not.
- A removal happens only for a new key on a full cache.

> **Note:** `put` must answer which key it removed.

## Coming Up With The Solution

### Example 1: three names on two places

Capacity is `2`. Write `a`, then `b`: the order is `a, b`. Read `a`: the order is `b, a`. Update `b`: the order stays `b, a`. Write `d`: it is new and the cache is full, so `b` leaves. The order is `a, d`.

**Why this example?** the update of `b` did not save it, while the read of `a` did.

### Brute force

Keep a list of keys in order of use and search it each time. With a capacity of a thousand and twenty thousand actions this is still correct, only slower.

### Optimal

A `LinkedHashMap` keeps keys in the order they were added, and writing a new value to an old key keeps its place. So an update needs nothing special. On a successful read, remove the key and put it again, which sends it to the end. For a new key on a full map, the first key of `keySet()` is the oldest.

## Writing The Solution

Make one `SmallCache`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(c).

Common mistake: creating the map in access order; then an update also moves the key and the wrong entry is removed later.

**Decide exactly which actions count as a use, then let the order of the map record it.**
