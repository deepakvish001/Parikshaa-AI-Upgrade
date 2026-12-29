## Problem

**Keep a seat for one person until a given minute, with many threads asking.**

```text
Input           Output
8               yes
desk 5 a1 a2    no
hold a1 meera   yes
hold a1 ravi    sold
at 4            1
pay a1 meera    unknown
state a1
count
state a9
```

The hold of minute 0 lasts 5 minutes, so minute 4 is still inside it. Meera pays, `a1` is sold, `a2` is left, and `a9` does not exist.

## Understand The Problem

- A hold covers its first minute and not its end minute.
- A payment needs a running hold, not just the right name.
- At any minute a seat is free, held or sold, never two of them.

> **Note:** The clock is handed in, so the program can move the time by hand. This is dependency injection.

## Coming Up With The Solution

### Example 1: seat `c2`, holds of 10 minutes

Anu holds `c2` at minute 20, so the end is 30. At 29 her payment would count. At 30 Anu pays and Dev holds in the same moment. Whoever gets the lock first, the answer is the same: Anu's hold is over, Dev's hold is new and ends at 40.

**Why this example?** At the end minute both people have a reason to think that the seat is theirs.

### Brute force

Clear all old holds before each call. It is right, but one question about one seat walks through the whole hall.

### Optimal

A small `Seat` knows its holder, its end and whether it is sold, and says itself if it is free at a given minute. `HoldDesk` locks, reads the clock once, asks the seat and writes. No timer is needed, so no second thread can come too late.

```text
  thread 1 --+
  thread 2 --+--> HoldDesk ---------------> «interface» Clock
  thread 3 --+    - mutex, minutes            now()
                  hold, pay, release            ^
                  state, freeCount              |
                      | 1..*              HandClock (the program's)
                      v
                    Seat (holder, end, sold)
```

## Writing The Solution

Make one `HoldDesk`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(log s) for a call, O(s) for freeCount and the extra space is O(s).

Common mistake: Reading the seat, letting the lock go to ask the clock, and locking again to write. By then another guest holds the seat.

**Do not clear what is old, just never believe it.**
