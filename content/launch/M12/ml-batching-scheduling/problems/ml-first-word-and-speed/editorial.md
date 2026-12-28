## Problem

**From a mixed log of tokens, find each request's first wait and mean gap, and the server's speed.**

```text
Input                 Output
1                     50.000000 40.000000
2 5                   60.000000 60.000000
100 140               31.250000
0 0 1 0 1
150 190 200 230 260
```

Request 0 gets tokens at 150, 190 and 230 after arriving at 100, so it waits 50 and then 40 between tokens.

## Understand The Problem

- A log line belongs to the request in `who`; lines are in no order.
- Waits and gaps are in milliseconds, the speed is per second.
- A request without a token is still a request: its arrival counts.

> **Note:** The three numbers pull against each other. Serving more requests at once raises the speed of the server and often makes each user's gap longer.

## Coming Up With The Solution

### Example 1: one slow talker

Arrival 5, tokens logged at 70, 10 and 25. The earliest is 10, so the wait is 5. The latest is 70, so the mean gap is (70 − 10) / 2 = 30. The real gaps, 15 and 45, have the same mean. The speed is 3 tokens in 65 ms: about 46.15 a second.

**Why this example?** Its log is out of order, and its gaps are not equal.

### Brute force

For each request read the whole log again. With 20,000 requests and 60,000 lines that is over a billion steps.

### Optimal

The gaps of a request add up to its latest time minus its earliest, all times between cancel. So one pass that keeps the count, the smallest and the largest time of each request is enough. `np.bincount`, `np.minimum.at` and `np.maximum.at` do it by request number.

## Writing The Solution

Read the input, call `read_log`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + m) and the extra space is O(n).

Common mistake: Writing `first[who] = np.minimum(first[who], when)`. When a request comes several times, only one of the writes stays.

**Users feel the first wait and the gap; the owner pays for the speed.**
