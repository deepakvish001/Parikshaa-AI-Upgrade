## Problem

**Answer from what is kept, join the open load, or start one; and know when a load is too old to join.**

```text
Input              Output
9                  load 1 mon
10                 anu waits
ask 0 anu mon      bala waits
ask 1 bala mon     load 2 tue
ask 2 chitra tue   chitra waits
answer 3 1 40      anu 40
ask 4 dev mon      bala 40
fail 5 2           dev 40
ask 6 esha tue     chitra sorry
ask 13 farid mon   load 3 tue
                   esha waits
                   load 4 mon
                   farid waits
```

Load 1 serves `anu` and `bala`. Its 40 also serves `dev`, up to second 12. Load 2 fails for `chitra`, and `esha` starts load 3 as if nothing had been asked.

## Understand The Problem

- The first caller who finds nothing starts the load. All others of that day only add their name.
- The kept time begins when the answer arrives, not when the question left.
- 0 free slots is the most wanted answer of a full day. Compare with `None`.

> **Note:** With one kept number and no sharing, ten callers in the second it ends would send ten questions.

## Coming Up With The Solution

### Example 1: a booking between question and answer

Load 1 for `sun` leaves with `anu`. At 1 the day is booked: the pointer from `sun` to load 1 is cut. `bala` finds no open load and starts load 2. When load 1 answers, it is not the day's open load, so 9 goes to `anu` and nowhere else.

**Why this example?** Nobody knows whether load 1 read the number before or after the booking. For new callers it must count as before.

### Brute force

Keep all loads, bookings and callers as rows and search them each time. It is right, and every question reads the whole day.

### Optimal

Three small maps. `waiting` goes from a load to its callers, `open` from a day to the one load that may be joined, `kept` from a day to a number and its end. A booking removes the day from `open` and `kept` and never touches `waiting`, so no caller is lost. An answer first checks that its load is still in `open`.

## Writing The Solution

Make one `SlotDesk`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) per call, and one step for each caller answered and the extra space is O(d + w) for d days and w waiting callers.

Common mistake: Hanging the waiting callers on the day. After a booking two loads run for the same day; the first answer then goes to everybody, also to people who asked after the booking and must not see the old number.

**Share the work of one load, but only among people for whom its answer is still right.**
