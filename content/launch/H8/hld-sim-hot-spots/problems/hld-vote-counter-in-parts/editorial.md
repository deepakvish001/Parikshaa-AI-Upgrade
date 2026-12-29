## Problem

**Choose parts, readers, hold and refresh so that no part is overworked, the screen is fresh, a crash loses few votes, and the bill is paid.**

```text
Input
2
{"votes": 6000, "servers": 50, "write_ms": 5, "read_ms": 20, "max_age_ms": 1000, "max_loss": 25, "part_price": 40, "reader_price": 30, "budget": 110}
{"votes": 6000, "servers": 50, "write_ms": 5, "read_ms": 20, "max_age_ms": 1000, "max_loss": 0, "part_price": 40, "reader_price": 30, "budget": 270}

Output
{"parts": 2, "readers": 1, "hold_ms": 200, "refresh_ms": 700}
busy:ok age:ok loss:ok cost:ok
null
no design
```

200 ms of patience turn 6000 writes into 250, so 2 parts are enough. Without patience the same show needs 45.

## Understand The Problem

- Hold, refresh and round time are three slices of one cake, `max_age_ms`. To make one bigger you take from the others.
- A part is written by a share of the writes, but it is read by every round in full. Splitting helps with writes only.
- More readers do not calm the parts. They only shorten the round.

> **Note:** A server writes its sum every `hold_ms` even if it has one vote. With many servers and few votes, holding for a short time makes more writes, not fewer.

## Coming Up With The Solution

### Example 1: dividing the age

Say `max_age_ms` is 1000, a write takes 5 ms, a read 20 ms, and there are 40 servers and 2 parts read in 40 ms. With hold 200 there are 200 writes a second, 500 ms on each part. The refresh gets 700, which adds 28.6 ms. The part is busy for 528.6 ms, and that holds.

**Why this example?** Hold 100 would give 400 writes, 1000 ms on each part. A little more patience was worth 2 more parts.

### Brute force

Four nested loops: 100 parts, 20 readers, 51 holds and 100 refreshes are over 10 million designs for one case.

### Optimal

Fix parts, readers and hold. A longer refresh makes the parts less busy and touches no other need than the age. So take the longest one the age allows; the fourth loop is gone. No such rule exists for the hold: a longer hold cuts the writes but shortens the refresh. So try every hold up to the one the loss allows. The budget ends the loops over parts and readers.

## Writing The Solution

Read the input, call `plan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(parts · readers · holds) and the extra space is O(1).

Common mistake: Tuning one number at a time. First the longest hold, then a refresh from what is left: the refresh becomes so short that the readers alone keep the parts busy.

**Splitting a counter moves the work from the writers to the readers, so size both together.**
