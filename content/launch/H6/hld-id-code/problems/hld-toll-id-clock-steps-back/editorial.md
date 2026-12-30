## Problem

**Give ids that never repeat and always grow at one booth, although its clock may stand still or go back.**

```text
Input     Output
9         42
0 1 1 2   43
1 10      wait 1
1 10      wait 2
1 10      46
1 9       47
1 11      wait 3
1 9       32
1 8
0 8
```

Time 10 has room for two ids. After that, no answer may touch the memory until the clock shows 11, where 46 is made.

## Understand The Problem

- Clocks are set right over the network again and again, so small steps back are normal.
- A booth's ids always grow, because the pair of `last` and sequence number only moves forward.
- `-w` leaves the waiting to the caller, so the class needs no clock of its own.

> **Note:** The time in an id can be a little later than the clock showed. It is never earlier than that of the id before.

## Coming Up With The Solution

### Example 1: a small step back

Take `slip` 3 and 2 sequence bits. An id goes out at 50 with sequence 0. The clock now shows 48, and the next id is 50 with sequence 1. At 46 the clock is 4 back, so the answer is -4 and nothing is stored. At 50 the id has sequence 2.

**Why this example?** Had the refusal stored 46, a call at 47 would look like a new time, and later 50 with sequence 0 would go out again.

### Brute force

Keep the times of all ids and search for the largest at each call. With 2000 vehicles that is thousands of steps for one id.

### Optimal

Work out the new time and sequence number first: the clock's time and 0 if it moved on, else `last` and the next number. Each refusal returns before the line that stores. So there is one place where memory changes, and it always goes with an id.

## Writing The Solution

Make one `TollIds`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) per call and the extra space is O(1).

Common mistake: Letting the sequence wrap to 0 when it is full. In a quiet test nothing happens. In the evening rush two vehicles share an id, and one of them pays for both.

**Uniqueness hangs on what the maker remembers, not on what its clock says.**
