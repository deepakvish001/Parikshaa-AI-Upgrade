## Problem

**How do you keep only the most recently used items when the room itself can change?**

```text
Input             Output
5 2 2             -
place 1 soap 30   -
place 1 tea 10    30
use 1 soap        tea
place 1 gur 40    2
count 1
```

Looking at soap makes tea the oldest, so gur pushes tea out and two items remain.

## Understand The Problem

- Placing an item that is already there only updates it and uses it.
- `resize` can push out many items at once.
- The two shelves do not share anything.

> **Note:** the order is by last use.

## Coming Up With The Solution

### Example 1: a shelf that shrinks

Room 3. Place a, b, c, then use a. The order from oldest is b, c, a. `resize 1` must drop two: b, then c, and a stays. `place d` then adds a fourth key, the size becomes 2, which is more than 1, so the hook drops a.

**Why this example?** it shows that shrinking is done by you and later arrivals by the hook.

### Brute force

Keep a list in use order and search it for each command. With about `30000` items and `30000` commands that is near `10^9` comparisons.

### Optimal

A `LinkedHashMap` made with access order `true` keeps the oldest entry first. After `put` adds a new key, it asks `removeEldestEntry`; returning `size() > room` removes that eldest entry, and saving its key tells the caller what left. `getOrDefault` also counts as a use. For `resize`, walk `keySet()` with an iterator and call `remove` until the size fits. Every step is constant time.

## Writing The Solution

Make one `Shelf`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: changing only the number in `resize` and expecting the hook to clean up; it runs only on a new key and removes only one.

**`removeEldestEntry` holds the line one entry at a time; a smaller line needs your own loop.**
