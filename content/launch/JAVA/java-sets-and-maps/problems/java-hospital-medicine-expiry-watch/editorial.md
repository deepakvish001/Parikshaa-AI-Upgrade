## Problem

**How can a part of a sorted stock be handed out so that it never goes stale?**

```text
Input        Output
6            10 5
add 10 5     9 2
watch 8      2
peek 1
add 9 2
peek 1
discard 10
```

The watch begins at day 8. Only day 10 exists at first. When day 9 arrives it lies inside the watched range, so the same kept map now starts at day 9. Discarding before day 10 removes day 9 only.

## Understand The Problem

- `discard(today)` keeps the stock of `today` itself.
- A watch is a range of days, not a list of the entries present when it was made.

> **Note:** one watch may be empty now and full later.

## Coming Up With The Solution

### Example 1: stock arriving after the watch

The store has 6 units for day 20. A watch from day 15 sees `20 6`. Then 1 unit for day 16 comes: the same watch sees `16 1`. `discard(17)` throws that 1 unit and the watch sees `20 6` again.

**Why this example?** the kept map changed twice although `from` was called once.

### Brute force

Keep the watched day and search all stock at every `peek`, and every day at each `discard`. That is up to `900` million steps.

### Optimal

A `TreeMap` can give views. `tailMap(day)` is a window on all keys from `day` on; it holds no data of its own, so it is made quickly and is always current. `headMap(today)` is the window on all keys below `today`: add up its values, then `clear()` it, which removes them from the real map. Each entry is removed only once, so all discards together stay cheap. Units are added with `merge` into a `long`.

## Writing The Solution

Make one `Store`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q log n) and the extra space is O(n + q).

Common mistake: returning `new TreeMap<>(stock.tailMap(day))`, which freezes the stock as it was.

**A view is a window, not a photograph.**
