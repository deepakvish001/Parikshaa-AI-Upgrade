## Problem

**Find the longest run of neighbouring rooms whose LCM of periods is at most L.**

```text
Input         Output
6 12          3
2 3 4 5 2 6
```

Periods 2, 3 and 4 have LCM 12, which fits. Adding 5 gives 60, which is past 12.

## Understand The Problem

- A block is a set of neighbouring rooms.
- Its meeting day is the LCM of the periods.
- The answer is 0 when no single room fits.

> **Note:** An LCM can pass 64 bits after just a few rooms, so it must never be built without a check.

## Coming Up With The Solution

### Example 1: a block that starts inside an older one

Take periods 5, 4, 3 with limit 12. Room 1 gives LCM 5. Adding 4 gives 20, which is too big, so only the block of 4 stays. Adding 3 gives 12, which fits. The longest block is 4, 3, of length 2.

**Why this example?** It shows that after a block breaks, a shorter ending of it can still continue.

### Brute force

Try every start and grow the block while it fits. With long blocks on 50000 rooms that is over a billion GCD steps.

### Optimal

Fix the last room r. The blocks ending at r grow to the left, and each LCM divides the next one. So each new different value is at least twice the previous, and up to 10^15 there are about 50 of them. Keep these values with the earliest start of each. For the next room, the list is the new room alone plus every old value combined with it; drop those past L. Before multiplying, let `factor = x / gcd(v, x)` and test `v > L / factor`. The oldest entry gives the longest block ending here.

## Writing The Solution

Read the input, call `longestBlock`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-hostel-rooms-common-day-run]]

The time complexity is O(n · log L · log V) and the extra space is O(log L).

Common mistake: multiplying first and comparing after. The product overflows and can look small.

**Few different LCMs end at one index; keep only those.**
