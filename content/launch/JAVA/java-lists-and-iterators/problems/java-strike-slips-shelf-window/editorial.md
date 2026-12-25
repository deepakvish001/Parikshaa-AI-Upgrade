## Problem

**How can a marker and its neighbours be removed in one walk, inside a window of a list?**

```text
Input           Output
7 1             1
4 5 0 6 7 0 8   4
1 7
```

The first slip takes 5 and 6 with it. The second takes 7, which is now just before it, and 8.

## Understand The Problem

- The book before a slip is the last one still kept, not the one before it in the input.
- A slip right after a slip is not eaten; it gets its own turn.
- Nothing outside the view may change.

> **Note:** `remove()` is allowed only once after each `next()` or `previous()`.

## Coming Up With The Solution

### Example 1: a chain of slips

Take the window 1 2 0 0. The walk keeps 1 and 2, so `kept` is 2. The first 0 is removed; `previous()` returns 2 and it is removed. The next record is a slip, so the walk steps back. That 0 is removed, then 1. The window is empty.

**Why this example?** it shows that the reach goes back further than the last record read, so a counter is needed.

### Brute force

Loop with an index over `part`, using `get` and `remove(i)`. The answers are right, but each call walks the linked list, so 100000 records need billions of steps.

### Optimal

Take `part.listIterator()` and count the books kept so far. At a slip call `remove()`. If `kept` is above zero, call `previous()` and `remove()`, and lower the count. Then look at `next()`: remove it if it is a book, otherwise call `previous()` so the slip is read again. Because `part` is a view, `line` shrinks with it.

## Writing The Solution

Read the input, call `strike`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n) and the extra space is O(1).

Common mistake: calling `remove()` twice in a row, which throws `IllegalStateException`, or removing inside a `for`-each loop, which throws `ConcurrentModificationException`.

**Move, then remove: one removal for every step of the iterator.**
