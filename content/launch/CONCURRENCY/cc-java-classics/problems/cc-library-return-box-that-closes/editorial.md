## Problem

**How do you build a small box that makes threads wait when it is full or empty, and can be closed?**

```text
Input   Output
1 4     waits | 0
T       got 7, in 7 | 0
P 7     in 8 | 1
P 8     waits | 1
P 9     closed, no 9 | 1
```

The `take` comes first and sleeps. `put(7)` wakes it, so both finish on one line. Book 8 stays, and `put(9)` sleeps until the closing tells it `false`.

## Understand The Problem

- Two reasons to sleep: full for `put`, empty for `take`.
- One more reason to wake: the box was closed.
- Closing refuses new books but keeps the old ones.

> **Note:** waking up only means "look again".

## Coming Up With The Solution

### Example 1: two sleepers, one book

The box is empty. Librarians A and B call `take` and sleep. A reader puts book 3 and calls `notifyAll`, so both wake. A gets the monitor, sees a book and takes it. B gets the monitor next, finds the box empty again and, because the test is a `while`, goes back to sleep. With `if`, B would take from an empty deque.

**Why this example?** it shows why the condition is checked again after every wake-up.

### Brute force

Loop until there is room, checking `size()` again and again. It gives the right numbers but keeps a processor busy the whole time, and without a lock two threads can still grab the same space.

### Optimal

Keep an `ArrayDeque`. Make all methods `synchronized`. `put` loops while the box is open and full, then returns `false` if closed, else adds. `take` loops while open and empty, then returns `-1` if empty, else removes the oldest. Every change, closing too, calls `notifyAll()`.

## Writing The Solution

Make one `ReturnBox`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(cap).

Common mistake: `notify()` in `close`, which wakes one sleeper and leaves the others sleeping for ever.

**Sleep in a loop, and tell everyone when anything changes.**
