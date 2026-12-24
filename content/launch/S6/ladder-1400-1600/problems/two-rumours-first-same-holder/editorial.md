## Problem

**For each pair of starting members, find the first minute both messages are with the same member.**

```text
Input         Output
6 3           3
2 3 4 4 4 1   4
1 2           0
6 1
5 5
```

In the first question the messages move 1,2 then 2,3 then 3,4 then 4,4, so they meet at minute 3. The third question starts with one member, so the answer is 0.

## Understand The Problem

- Both messages move at the same time, one step each minute.
- Passing the same member at different minutes does not count.
- The member may forward to himself.

> **Note:** Once together, the messages stay together, because they follow the same rule.

## Coming Up With The Solution

### Example 1: two tails into one member

Take next members 3, 4, 5, 5, 5 and start at 1 and 2. After 1 minute the messages are at 3 and 4, still apart. After 2 minutes both are at 5. The answer is 2.

**Why this example?** The two tails have the same length, so they arrive together. With different lengths and a self loop at the end they would also meet, once the longer one arrives.

### Brute force

Simulate minute by minute. A pair that never meets must be followed for n minutes, and with 40000 questions this is 1.6 billion steps.

### Optimal

If the messages are together at minute t, they are together at every later minute. So the answer is the point where the value flips from apart to together. Build `up[k][i]`, the member reached after 2 to the power k minutes. From the largest k down, jump both only if they would still be apart; add the jump to t. Afterwards they are at the last moment of being apart, within the 17 tables. If one more step joins them, the answer is t + 1, else they never meet.

## Writing The Solution

Read the input, call `meetMinutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-rumours-first-same-holder-run]]

The time complexity is O((n + q) log n) and the extra space is O(n log n).

Common mistake: comparing the sets of members visited. A common member means nothing if the minutes differ.

**A property that stays true once true can be searched with doubling jumps.**
