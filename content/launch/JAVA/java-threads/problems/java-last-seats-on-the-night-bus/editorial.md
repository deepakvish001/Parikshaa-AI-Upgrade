## Problem

**Which bus class never sells a seat twice when several counters book at the same moment?**

```text
Input   Output
5 3     2 1
3 2 2   1 0
3 3 1   yes 4
2 4
```

Five seats and two counters asking for 2: both fit, one seat remains. Three counters then ask for 1 each and only the first to get in succeeds. The cancel frees 4 of the 5 booked seats.

## Understand The Problem

- In a rush the program prints how many counters succeeded, not which ones, so the answer does not depend on who came first.
- `Gate.pause()` stretches the time between the check and the taking, so a missing lock shows every time.

> **Note:** this kind of bug is called a race: the result depends on which thread runs when.

## Coming Up With The Solution

### Example 1: two counters and one seat

One seat is free and two counters ask for it. Without a lock the first sees 1 and pauses; the second also sees 1 and pauses. Both take a seat, and the bus shows -1. With `synchronized`, the second counter waits outside until the first is done, then sees 0 and says no.

**Why this example?** it is the smallest case where the order of the threads matters.

### Brute force

A lock around a seat map that is counted seat by seat is correct, but with 200000 seats and 60000 requests it does billions of steps.

### Optimal

Remember one number, the free seats. Mark `book`, `cancel` and `left` as `synchronized`, so all of them use the lock of the same `Bus` object. Then the check, the printing and the taking are one step: no other thread can enter in between. Every request is now constant work.

## Writing The Solution

Make one `Bus`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: locking only the line that subtracts, or locking an object that is made new in each call.

**Lock the whole check-and-act, on one shared object.**
