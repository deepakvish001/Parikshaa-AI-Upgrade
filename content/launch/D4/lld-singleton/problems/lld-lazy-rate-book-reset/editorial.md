## Problem

**Make the one object at its first use, exactly once, and let tests start again without hurting whoever holds the old one.**

```text
Input         Output
7             no
disk tea 10   0
made          10
reads         0
ask tea       1
ask milk      yes
reads
made
```

Before the first `ask` nothing is made or read. Then one book answers both questions with a single read of the disk.

## Understand The Problem

- "Is there a book?" is answered by the static field, never by the content of the book.
- Reading belongs to the constructor, so a book is always complete, and one book means one read.
- The map from `readAll()` belongs to the disk. The book needs a copy.

> **Note:** "Lazy" means: not before somebody needs it.

## Coming Up With The Solution

### Example 1: the price board of a juice stall

The disk says `mango 40`. A first ask makes the board. Somebody keeps it and changes mango to 45. After a reset the disk gets 50. A new ask reads 50, the kept board still says 45, and the disk was read twice.

**Why this example?** Old book, new book and disk have three different rates, so any mix-up is seen.

### Brute force

Create the object when the program starts. It is simple, but it pays for the disk even when nobody asks, and the tests share one object: each one inherits the changes of the one before.

### Optimal

A static field that may be empty is the whole mechanism. `getInstance()` fills it when it is empty, `isMade()` looks at it, `resetForTests()` empties it. Because the reset touches only the field, the old object lives on for its holders.

```text
  RateBook                              Disk (given)
  - one: RateBook or nothing (static)   - rates
  - rates: a copy of its own            + readAll()
  + getInstance()  (static)                 ^
  + isMade()       (static)                 |
  + resetForTests() (static)                |
  + rate(item), change(item, rate)          |
  - constructor ---- reads once ------------+

  after a reset:   one ---> nothing
  who kept it  --> old RateBook (still works)
```

## Writing The Solution

Make one `RateBook`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a question, O(r) when a book is made and the extra space is O(r) for a book.

Common mistake: Letting the reset do more: refilling the same object, or making the next one at once. The first changes a book under somebody's hands, the second reads a disk nobody asked for.

**Forgetting an object is not the same as changing it.**
