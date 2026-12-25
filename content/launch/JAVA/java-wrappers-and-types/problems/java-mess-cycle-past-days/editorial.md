## Problem

**In which round and slot does a day fall, also before day zero?**

```text
Input       Output
7 4         0 0
0 9 -1 -7   1 2
            -1 6
            -1 0
```

With a cycle of 7, day 9 is one full round and 2 more days. Day -1 is just before day 0, so it is the last slot of round -1.

## Understand The Problem

- Slots are never negative.
- Rounds are negative for days before day 0.
- The days can be any `int`.

> **Note:** a day that is an exact multiple of `m` always has slot 0.

## Coming Up With The Solution

### Example 1: looking into the past

Take `m = 5` and day -8. Round -1 holds days -5 to -1, so round -2 holds days -10 to -6. Day -8 is in round -2, and it is the third day there, slot 2. Check: -2 times 5 plus 2 is -8.

**Why this example?** it shows that round and slot together give the day back.

### Brute force

Add `m` again and again while the day is negative and count the rounds. For a day near minus two billion and a small `m` this takes far too long.

### Optimal

`Math.floorDiv` rounds the quotient down to the lower whole number, and `Math.floorMod` gives the matching remainder, which is from 0 to `m-1` when `m` is positive. Both work for every `int` here.

## Writing The Solution

Read the input, call `slotOf`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: using `/` and `%`. In Java `-1 / 7` is 0 and `-1 % 7` is -1.

**For cycles with negative numbers, use floorDiv and floorMod.**
