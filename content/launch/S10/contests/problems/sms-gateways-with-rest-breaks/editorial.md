## Problem

**Find the first second by which the gateways together finish k SMS.**

```text
Input   Output
2 7     11
2 2 3
3 5 0
```

Gateway 1 finishes its SMS at 2, 4, then rests 3 seconds and finishes at 9 and 11. Gateway 2 finishes at 3, 6 and 9. That makes 7 SMS at second 11, and only 6 at second 10.

## Understand The Problem

- A gateway sends `c` SMS back to back, rests `r` seconds, and repeats.
- All gateways work at the same time.
- An SMS that is half sent does not count.

> **Note:** The rest after the last needed burst does not matter, because we only ask when the k-th SMS is done.

## Coming Up With The Solution

### Example 1: one gateway with a short rest

Take `a = 1`, `c = 3`, `r = 5` and `k = 5`. The cycle is 8 seconds. At time 8 we have 3 SMS. At time 9 we have 4, and at time 10 we have 5. At time 7 the gateway is resting and still has only 3.

**Why this example?** At time 7 the plain division `7 / 1` would say 7 SMS. The cap at `c` is what stops that.

### Brute force

Simulate with a heap and take the SMS one by one. There can be 10^12 of them, so this never ends.

### Optimal

If `T` seconds are enough, more seconds are also enough. So binary search on `T`. For one gateway a cycle takes `c·a + r` seconds. Count the full cycles, then add the SMS of the unfinished one, at most `c`. Stop adding when the total reaches `k`, because the full sum can pass 64 bits. The first gateway alone gives an upper limit for the search, about `2·10^18`.

## Writing The Solution

Read the input, call `earliestTime`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:sms-gateways-with-rest-breaks-run]]

The time complexity is O(n · log V), V is about 2·10^18 and the extra space is O(n).

Common mistake: forgetting the cap at `c`, or summing all counts into a 64 bit number without stopping.

**Do not simulate the items; ask how many are done by time T.**
