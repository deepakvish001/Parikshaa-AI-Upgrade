## Problem

**How do you always know which customer has been quiet the longest?**

```text
Input         Output
5             sita:20 ram:60
add ram 50    20
add sita 20
add ram 10
quiet 2
ask sita
```

Ram entered first but bought again later, so Sita is in front of him.

## Understand The Problem

- `add` and a successful `ask` move a name to the back of the queue of quietness.
- `has` and `quiet` only look.
- Balances grow past the `int` range.

> **Note:** the book order is by last touch, not by first entry.

## Coming Up With The Solution

### Example 1: a look that must not count

Add Amit 4, then Bela 9. The order is Amit, Bela. `has amit` uses `containsKey`, so nothing moves. `ask amit` uses `get`: Amit goes to the end and the order is Bela, Amit. `close` now removes the first entry, Bela with 9, and Amit is alone.

**Why this example?** it separates the calls that move a key from those that do not.

### Brute force

Keep the names in an `ArrayList` in touch order and search for a name each time it is touched. With `30000` names and `30000` touches this is near `10^9` comparisons.

### Optimal

The third argument of the `LinkedHashMap` constructor, `true`, turns on access order: every `get`, `put` or `merge` of an existing key moves its entry to the end, in constant time. So the first entry is always the quietest. `quiet` walks `entrySet()` and stops after `k`; walking does not reorder. `close` takes the first entry through an iterator and calls `it.remove()`. Never call `get` inside that walk: in access order it changes the map and the iterator throws.

## Writing The Solution

Make one `Khata`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: writing `has` with `get(name) != null`, which quietly moves the customer to the back.

**In access order, even reading with `get` is a change.**
