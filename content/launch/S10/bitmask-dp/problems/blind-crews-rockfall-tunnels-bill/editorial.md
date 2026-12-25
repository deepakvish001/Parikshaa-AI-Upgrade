## Problem

**Choose a crew each day, knowing what is clear, so that the expected total fee is as small as possible.**

```text
Input     Output
2 3       7.500000000
3 2 1 2
5 1 1
4 1 2
```

The first day of crew 1 cannot be wasted. After that the exact crew of the remaining tunnel is cheaper than crew 1.

## Understand The Problem

- A day is paid whether or not the chosen tunnel was blocked.
- Lists may overlap, and the same crew may be hired on many days.
- `-1` happens only when some tunnel is on no list.

> **Note:** The answer is a long-run average over luck, not the cost of one lucky run.

## Coming Up With The Solution

### Example 1: one crew for three tunnels

One crew lists tunnels 1, 2 and 3 at fee 2. With nothing clear, the first day surely helps: 2. With one clear, 2 of 3 picks are useful, so 1.5 days on average: 3. With two clear, 1 of 3 is useful, so 3 days: 6. The total is 2 + 3 + 6 = 11.

**Why this example?** It shows how the wasted days grow as fewer tunnels stay blocked.

### Brute force

Repeat the equation "fee plus the average of the next values" over all sets until it settles. It needs hundreds of sweeps.

### Optimal

A wasted day changes nothing, so the best crew for this set is still the same crew. Let its list have s tunnels, u of them blocked. It takes s / u days on average to hit a new one, and each of the u is equally likely. So `E = fee * s / u + average of E[next]`. Every next set is larger, so fill the sets from full to empty and take the minimum over crews.

## Writing The Solution

Read the input, call `cheapestClearing`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:blind-crews-rockfall-tunnels-b-run]]

The time complexity is O(2^n · m · n) and the extra space is O(2^n).

Common mistake: taking the crew that is cheapest for today's progress. It may leave tunnels that are expensive to finish.

**A turn that leads back to the same state is solved with a division, not with a loop.**
