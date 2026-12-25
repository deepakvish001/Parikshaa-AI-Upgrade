## Problem

**Run an auto booking system on a one-way ring and answer every command.**

```text
Input        Output
10 3 5 4     BOOKED 1 1 51 2
1 4 8        BOOKED 2 2 51 3
BOOK 0 3 9   BUSY 9 8
BOOK 1 6 2   1 51
WHERE 2 1
EARN 1
```

Autos 1 and 3 can reach stop 3 in 5 minutes; auto 1 is nearer. It is then busy until minute 8, so the second ride goes to auto 2, which drives 2 links.

## Understand The Problem

- The drive is always forward round the ring.
- An auto is free again in the very minute it drops the rider.
- Choose by drive, then earnings, then number.

> **Note:** Only one thing decides if an auto can be used: the minute it becomes free. Nothing needs to happen between two commands.

## Coming Up With The Solution

### Example 1: the auto that looks nearest is the farthest

With 8 stops, a rider at stop 3 and an auto at stop 4: it must go 4, 5, ..., 8, 1, 2, 3, which is 7 minutes. An auto at stop 1 needs only 2.

**Why this example?** It shows that the distance has a direction.

### Brute force

Keep a clock and reduce every auto's busy time minute by minute. With times up to 10^9 this cannot finish.

### Optimal

Keep for each auto its free minute, stop, earnings and ride count. For a booking check the errors first, then scan all autos, skip the busy and the too far, and take the smallest (drive, earnings, number). The drive is `(from - stop + S) % S`. Update the chosen auto at once.

## Writing The Solution

Make one `AutoStand`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

[[visual:one-way-ring-auto-booking-run]]

The time complexity is O(q · K) and the extra space is O(K).

Common mistake: taking the shorter way round, or writing `<` where an auto free exactly at `t` must count.

**Store when something ends instead of stepping through time.**
