## Problem

**Simulate the single line and report when the last bill ends and which counter served most.**

```text
Input   Output
2 4     22 1
2 5
0 3
1 2
2 4
12 2
```

Counter 1 is faster, so it takes the first customer. The third must wait until second 6. Counter 1 is busy again until 14, so the fourth customer goes to counter 2 at second 12.

## Understand The Problem

- The line is served strictly in arrival order.
- A customer never waits for a faster counter if any counter is free.
- Several counters can become free at the same second.

> **Note:** Times go past the range of a 32-bit integer.

## Coming Up With The Solution

### Example 1: two counters that finish together

Take speeds 3 and 2 and customers (0, 2), (0, 3), (6, 1). The first takes counter 2 until 4, the second counter 1 until 9. At second 6 only counter 2 is free, so it serves the third until 8. The last bill ends at 9, and counter 2 served two.

**Why this example?** The last customer to arrive is not the last to finish.

### Brute force

For every customer scan all counters. With 30000 of each that is about a billion checks.

### Optimal

Keep the free counters in a heap ordered by speed then number, and the busy ones in a heap ordered by finishing second. The clock is the later of its old value and the arrival. If no counter is free, jump to the earliest finish. Release every counter finished by the clock before choosing, then pop the best free one.

## Writing The Solution

Read the input, call `billingDay`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:sweet-shop-counters-fastest-fr-run]]

The time complexity is O((n + c) log c) and the extra space is O(c).

Common mistake: releasing only one finished counter, so a faster one that finished too is overlooked.

**Free by preference, busy by time, and release all before you choose.**
