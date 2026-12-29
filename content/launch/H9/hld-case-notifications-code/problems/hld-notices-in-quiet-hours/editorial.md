## Problem

**Decide at each run which waiting messages go out, which wait and which are dropped.**

```text
Input                     Output
11                        m1 queued
1 5                       m2 queued
choose ravi on 1320 420   m3 queued
take 1300 m1 asha offer   m4 queued
take 1300 m2 ravi offer   run 1330
take 1300 m3 asha offer   m1 sent A
take 1310 m4 ravi otp     m4 dropped late
run 1330 2                m1 repeat
choose asha off 0 0       run 1850
take 1335 m1 asha offer   m3 dropped off
run 1850 9                run 1860
run 1860 9                m2 sent A
```

At 1330 only `m1` may go: `m4` is late, Ravi has quiet time, and Asha has had her 1 offer. She then switches offers off, so `m3` is dropped at 1850, and `m2` leaves at 1860, when Ravi's night is over.

## Understand The Problem

- A repeat is the same `id`, whatever became of the first message.
- Waiting and dropping are different: quiet time, a full cap and failed providers only hold a message back.
- The room counts deliveries, not checks.

> **Note:** An OTP that nobody could deliver in time is dropped. A late code only confuses its owner.

## Coming Up With The Solution

### Example 1: a cap that a failure must not touch

Take `cap` 1. User `u` has offers `x` and `y`, taken at 50. At 60 both providers are down: `x` is tried, fails and waits. At 61 A is back. The count of `u` is still 0, so `x` goes out and the count becomes 1. `y` waits until the next day.

**Why this example?** If the failed try had been counted, `u` would get nothing on this day, although no offer ever reached him.

### Brute force

Keep all messages ever taken in one table and all deliveries in a log. Each run walks the table and counts in the log. With 1500 lines that is still fast, but a bank takes millions of messages, and the table never shrinks.

### Optimal

Keep only the waiting messages, in two lists, so an OTP never stands behind a campaign. A check returns one word: go, wait or a reason to drop. The run builds a new list of those that stay, in their old order. Choices sit in one dictionary that is read in the run, and the count belongs to a pair of user and day, so a new day starts at 0 by itself. The count goes up only after `send` has said `True`.

## Writing The Solution

Make one `Desk`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(waiting messages) per run and the extra space is O(messages taken).

Common mistake: Checking the choice in `take`. It looks thrifty, since unwanted offers never enter the queue. But a campaign waits for hours, and whoever switches offers off in that time still gets one.

**What can change while a message waits must be checked when it leaves.**
