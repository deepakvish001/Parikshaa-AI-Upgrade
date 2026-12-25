## Problem

**Run an auto booking system on a one-way ring and answer every command.**

```text
Input        Output
10 3 8 4     BOOKED 1 1 30 1
1 7 8        BOOKED 2 1 105 4
BOOK 0 2 5   BUSY 2 11
BOOK 1 5 2   2 135
WHERE 2 1
EARN 1
```

Auto 1 reaches stop 2 first and is busy until minute 4 at stop 5. The next rider waits at stop 5, so auto 1 can pick up at minute 4, earlier than the two free autos. That ride uses the link from 10 to 1, so each of its 7 links costs 15.

## Understand The Problem

- The drive is always forward round the ring.
- A busy auto can be booked; it starts from its last drop.
- Choose by pickup minute, then free minute, then number.
- A ride with `from > to` costs 15 a link, others 10.

> **Note:** All that matters about an auto is where and when it becomes free. Nothing needs to happen between two commands.

## Coming Up With The Solution

### Example 1: the busy auto wins

With 8 stops, `t = 10` and a rider at stop 3: a free auto at stop 4 must drive 7 links, pickup 17. An auto that drops someone at stop 2 at minute 12 picks up at 13.

**Why this example?** It shows that neither "free now" nor "looks near" decides.

### Brute force

Keep a clock and move it minute by minute until each auto is free. With times up to 10^9 this cannot finish.

### Optimal

Keep for each auto its free minute, free stop, earnings and ride count. For a booking check the errors first, then scan all autos: pickup is `max(t, free) + (from - stop + S) % S`. Skip pickups after `t + W`, and take the smallest (pickup, free, number). Update the chosen auto: free minute `pickup + ride`, stop `to`. One fare can be 15 million, so earnings need 64 bits.

## Writing The Solution

Make one `AutoStand`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

[[visual:one-way-ring-auto-booking-run]]

The time complexity is O(q · K) and the extra space is O(K).

Common mistake: skipping busy autos, or adding the drive to `t` when the auto is free only later.

**Store when something ends instead of stepping through time.**
