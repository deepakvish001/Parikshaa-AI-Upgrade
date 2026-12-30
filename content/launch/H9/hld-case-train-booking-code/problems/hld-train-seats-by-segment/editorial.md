## Problem

**Sell each part of each seat to one person at a time, while a cheap and slightly old number is shown to the crowd.**

```text
Input               Output
11                  asha seat 1
2 5 10 5            0-4 free 1
hold 0 asha 0 2     ravi seat 1
count 1 0 4         asha paid
hold 2 ravi 2 4     meena seat 2
pay 3 asha          0-4 free 1
hold 4 meena 1 3    sunil none
count 5 0 4         ravi refund
hold 5 sunil 0 4    sunil seat 2
pay 12 ravi         2-4 free 1
hold 12 sunil 3 4
count 12 2 4
```

Asha leaves at stop 2 and Ravi gets on there, so both have seat 1. Ravi pays at 12, the very second his hold is over, and gets his money back.

## Understand The Problem

- Two journeys on one seat clash only if they share a part. Meeting at a stop is no clash.
- A phone that got no answer asks again. The second hold must give the same seat, not one more.
- The page may be wrong for some seconds; the hold may never be.

> **Note:** No timer runs. A hold that is over is cleared by the next call, whoever makes it.

## Coming Up With The Solution

### Example 1: keep the long stretch

Seat 1 is free from 0 to 5, seat 2 only from 3 to 5. Somebody wants 3 to 4. Seat 1 would work, but then nobody could ride it from 0 to 5. Seat 2 has the shorter stretch, 2 parts against 5, so it is given, and seat 1 stays whole.

**Why this example?** Giving the first free seat breaks up the long journeys one by one, and the train leaves with many small gaps that nobody can use.

### Brute force

Keep a list of all tickets and work out from it who has what. Each call reads the whole day again, for every seat and every stretch.

### Optimal

Give every seat a row with one place for each part, and write the owner's name there. Every method first clears the holds that are over; all holds last equally long, so they end in the order they were made and a simple queue is enough. Holds, payments and cancels use only these rows. `count` has a small table of its own that no other method reads.

## Writing The Solution

Make one `Train`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(seats · stops) per call and the extra space is O(seats · stops + names).

Common mistake: Letting the shown number decide. A page that says 0 is then a refusal, although a seat came back seconds ago, and a page that says 3 is a promise nobody can keep.

**Show the crowd a guess, but give the seat away only after looking at the seat itself.**
