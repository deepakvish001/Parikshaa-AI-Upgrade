## Problem

**Choose at most k heats, respecting each rest, to collect the most points.**

```text
Input   Output
4 2     13
6 1
10 2
7 0
5 0
```

The richest heat gives 10 but stops everything after it. Heats 1 and 3 respect the rest of heat 1 and give 13.

## Understand The Problem

- A rest of `0` allows the very next heat.
- The cap `k` counts heats swum, not heats skipped.
- Totals can pass the 32-bit range.

> **Note:** The rest looks only forward, so the choice at a heat affects only later heats.

## Coming Up With The Solution

### Example 1: a strong opener with a long rest

Take p = 8, 5, 5 with rests 2, 0, 0 and k = 2. Swimming heat 1 gives 8 and nothing more. Skipping it, heats 2 and 3 give 10. So the answer is 10.

**Why this example?** It shows that a large first prize can cost more than it gives.

### Brute force

Try every group of at most k heats. With thousands of heats and fifty swims the number of groups is beyond any machine.

### Optimal

Stand at heat i with j swims left. Either skip it, or take p_i and continue at heat i + r_i + 1 with j − 1 swims. The future depends only on i and j, so fill a table. Do one row per number of swims, from the last heat to the first, and keep just the previous row. That is n times k steps, about 1.5 million.

## Writing The Solution

Read the input, call `bestPoints`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:swim-meet-heats-with-rest-run]]

The time complexity is O(n·k) and the extra space is O(n).

Common mistake: being greedy on the biggest points, or adding in 32-bit integers.

**A limit on how many you may take becomes one more dimension of the state.**
