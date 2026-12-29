## Problem

**Let exactly one of many bookings at the same time win a seat.**

```text
Input              Output
6                  yes
hall h1 a1 a2      no
book h1 a1 meera   meera
book h1 a1 ravi    a2
owner h1 a1        no
free h1
book h1 a9 ravi
```

Meera finds `a1` free and gets it. Ravi comes later and is refused, and `a9` is not in this hall.

## Understand The Problem

- "Is it free?" and "it is mine" are one step, not two.
- The answer `true` is a promise: this person's name is on the seat.
- The question to the desk stands between the look and the write, which is just where another thread can slip in.

> **Note:** Looking first and acting later on what you saw is called a check-then-act race.

## Coming Up With The Solution

### Example 1: seat `b4`, wanted by anu and dev

Without a lock anu sees `b4` free and asks the desk. Dev sees it free too and asks. Both hear yes, both write, and dev's name is the last one. Anu has a ticket for a seat that is not hers. With a lock, dev waits outside until anu's name is written, and then sees a taken seat.

**Why this example?** One seat and two people are enough to show the whole mistake.

### Brute force

Write `book` as for one thread. Every single command is right, and a rush gives one seat to several guests.

### Optimal

`SeatMap` holds a mutex next to the data that it guards. Each public method starts with a `lock_guard`, so nobody outside can forget it and every `return` lets go. The mutex is a member, not static, so halls do not disturb each other.

```text
  thread 1 --+
  thread 2 --+--> SeatMap ----------------> «interface» Desk
  thread 3 --+    - mutex (one per hall)      allows(person)
                  - seat -> person                ^
                  book, cancel                    |
                  owner, freeSeats        FrontDesk (the program's)
```

## Writing The Solution

Make one `SeatMap`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(log s) for a booking, O(s log s) for freeSeats and the extra space is O(s).

Common mistake: Two short locks, one for the look and one for the write. Each step is safe, but the decision is old by the time it is written.

**Lock the whole decision, not each line of it.**
