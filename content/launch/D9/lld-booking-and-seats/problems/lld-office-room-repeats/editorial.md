## Problem

**Book a room on every day of a repeat, or on none, and undo days later.**

```text
Input                     Output
8                         yes
room sun                  no
room sun                  1
every sun 1 600 660 7 3   0
once sun 8 630 700        2
once sun 8 660 700        yes
skip 1 8                  660-700#2
busy sun 8                2
cancel 1
```

Booking 1 takes days 1, 8 and 15. The call at 630 clashes on day 8 and gets 0, the call at 660 gets number 2. One day is skipped, so `cancel` finds 2 days.

## Understand The Problem

- A repeat only answers one question: which days?
- The rule for a clash is about one room on one day, so it belongs to the room.
- `skipDay` and `cancel` start from a number, so a booking must know its room and days.

> **Note:** Two times clash when each starts before the other ends.

## Coming Up With The Solution

### Example 1: a yoga class in the hall

The hall is taken on day 7 from 600 to 660. Yoga asks for days 3, 5 and 7 at 630. Days 3 and 5 are free, day 7 is not, so the answer is 0 and days 3 and 5 stay empty.

**Why this example?** The clash comes last, after two good days.

### Brute force

Keep one list of all bookings in `RoomBooker` and search it in every method. The answers can be right, but the clash rule is then written in several places, and each new kind of repeat opens `book` again.

### Optimal

`Room` owns a calendar with `isFree`, `put` and `drop`. `book` asks the repeat once, checks all days and only then writes them. The booking keeps the room and a copy of the days. `Rota`, which you never saw, works like your own two.

```text
      «interface»
        Repeat <------------- RoomBooker
      days(first)   asks once   book, skipDay, cancel, busy, free
      ^    ^    ^                 |                  |
      |    |    |                 | 0..*             | 0..*
    Once Every Rota              Room <----------- Booking
          (the program's)     isFree, put, drop    its room, its days
```

## Writing The Solution

Make one `RoomBooker`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(d · s) for a booking of d days with s entries a day and the extra space is O(all booked days).

Common mistake: Keeping the list that `days` returned. It belongs to somebody else, and after the next rota booking your old booking cancels the wrong days.

**Check everything first, then change everything.**
