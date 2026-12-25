## Problem

**How can a list be edited, grown and shrunk in a single walk?**

```text
Input          Output
5 5            5
0 -1 13 -1 4   5 5 3 3 4
```

The first two cards are removed. 13 is split into 5, 5 and 3, and the ditto after it copies the 3, the card now before it.

## Understand The Problem

- An added card must be read again, because it can still be above `cap`.
- A ditto looks at the finished card before it, not at the input.

> **Note:** `add` places the new element just before the cursor, so the next `next()` would skip it.

## Coming Up With The Solution

### Example 1: one big card

Take `cap` 4 and the card 9. `next()` gives 9, so `set(4)` and `add(5)`. The cursor is now after the 5. `previous()` steps back over it. `next()` gives 5: `set(4)`, `add(1)`, `previous()`. `next()` gives 1, which stays. The row is 4 4 1.

**Why this example?** without `previous()` the card 5 would stay too full.

### Brute force

Loop with an index and call `get(i)`, `set(i, x)`, `add(i + 1, x)` and `remove(i)`. A `LinkedList` has to walk to index `i` for each call, up to 50000 steps, so 100000 cards need billions of steps.

### Optimal

Take `cards.listIterator()`. Read a card with `next()`. Use `remove()` for a zero or a ditto with nothing before it, `set` to change a number, and `add` then `previous()` to split. Remember the last finished number for the dittos. Every step is constant time.

## Writing The Solution

Read the input, call `tidy`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + cards made) and the extra space is O(1).

Common mistake: forgetting `previous()` after `add`, so the rest of a big card is never checked.

**A `ListIterator` edits where it stands, so there is no searching by index.**
