## Problem

**How can many readers share a board while a writer gets it alone, with waiting readers served before waiting writers?**

```text
Input   Output
4       1 0 0 0
R+      1 0 0 1
W+      0 1 0 0
R-      0 0 0 0
W-
```

In sample 1 the writer arrives while a reader is inside, so he waits. When the reader leaves, the board is empty and no reader waits, so the writer enters.

## Understand The Problem

- Readers block only for a writer who is already at the board.
- A writer is blocked by three things: a writer inside, readers inside, or readers waiting.

> **Note:** A count of people inside is not enough; you also need the number of waiting readers.

## Coming Up With The Solution

### Example 1: a writer with readers behind him

A writer is at the board. Two readers arrive and wait, then another writer arrives and waits. The first writer leaves: `writing` becomes false and everybody wakes. If the second writer gets the lock first, he sees `waitingReaders` is 2 and sleeps again. Both readers enter.

**Why this example?** It shows that the order in which threads wake must not matter.

### Brute force

One lock around the whole visit is safe, but it lets only one reader at the board, so the statement's rule is broken at once.

### Optimal

Guard three values with one monitor: readers inside, a writing flag, and waiting readers. A reader counts himself as waiting, loops while someone writes, then counts himself in. A writer loops while any of the three is non zero. Waking must be `notifyAll()`, because `notify()` may wake a writer who only goes back to sleep while the readers stay asleep. The last reader and every writer wake the others when they leave.

## Writing The Solution

Make one `MenuBoard`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: Making new readers wait because a writer is waiting. That is a different rule, the one where writers go first.

**Decide who goes first, then write it into the writer's or the reader's `while` condition.**
