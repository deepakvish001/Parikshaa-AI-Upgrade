## Problem

**Run a booking desk for c nets with expiring holds, bumping by priority, a waitlist and reports.**

```text
Input          Output
1 10 8         HELD
BOOK 1 11 1    HELD BUMPED 11
BOOK 2 12 2    WAITING
BOOK 3 13 1    BUMPED
STATUS 4 11    ERR NOT_HELD
PAY 5 11       1 0 0 1 1
REPORT 12      OK
PAY 21 13      OK
CANCEL 30 13
```

One net. Booking 11 is held, then booking 12 with a higher priority bumps it. Booking 13 cannot bump anyone, so it waits. The hold of 12 ends at minute 12 and 13 takes the net. It pays at 21, before its own hold ends at 22, and later cancels.

## Understand The Problem

- A net is taken only by a held or paid booking.
- Expiry happens between commands, at its own time, not at the time of the next command.
- A report shows five counts, so keep running totals instead of counting every booking each time.

> **Note:** A promoted booking starts its hold at the expiry moment, so one command may trigger a whole chain of expiries.

## Coming Up With The Solution

### Example 1: a chain with one net

One net, hold length 3, four bookings at minute 1. The first is held until 4, the second from 4 to 7, the third from 7 to 10 and the fourth from 10 to 13. A status at minute 10 finds the fourth one held, and a report at 12 still counts one hold and three expired.

**Why this example?** Starting a promoted hold at the command's time would keep the second booking held at minute 10, which is wrong.

### Brute force

Keep all bookings in one list and search it for the next expiry, the hold to bump and the next one waiting. With 30000 commands that is hundreds of millions of steps.

### Optimal

Each hold lasts `h` and holds begin in time order, so their end times only grow: one queue handles expiry. For each priority keep a stack of holds, whose top is the newest, and a queue of waiting bookings. An entry whose booking has changed state is skipped when it reaches the top or front. Every booking enters each container once, so the total work is O(q).

## Writing The Solution

Read the input, call `book`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cricket-net-holds-and-waitlist-run]]

The time complexity is O(q) and the extra space is O(q).

Common mistake: removing paid or cancelled bookings from the middle of a list, or handling all expiries first and filling the nets afterwards.

**When all timers have the same length, a queue replaces the priority queue.**
