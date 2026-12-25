## Problem

**Give `n` lighthouses different non-empty sets of nights, at most `k` lamps a night, using the fewest nights.**

```text
Input   Output
1       3
5 3     1 1
        1 2
        1 3
        2 1 2
        2 3 1
```

With 2 nights there are only 3 codes, so 5 lighthouses need 3 nights. Three single nights and two pairs use 7 lamps, and no night gets more than 3.

## Understand The Problem

- A code is a set, so the order of its nights does not matter.
- The limit `k` is per night, not per lighthouse.
- Only `m` must be smallest; the codes are free.

> **Note:** Codes are not forced to be binary numbers of the same length.

## Coming Up With The Solution

### Example 1: oil forces a longer calendar

Take `n = 6`, `k = 2`. Three nights would give 6 lamps, but 3 single codes and 3 pairs already need 9. Four nights give 8 lamps, and 4 single codes and 2 pairs need exactly 8. The pairs must be {1,2} and {3,4}.

**Why this example?** The answer is larger than the number of bits, and the last codes must not overlap.

### Brute force

Try `m = 1, 2, ...` and choose sets by backtracking. It works only for about 8 lighthouses.

### Optimal

The cheapest `n` codes are all sets of size 1, then size 2, and so on; their total size must be at most `m·k`, which gives the smallest `m`. Full sizes load every night equally. For the last size `w`, take whole classes of codes that are cyclic shifts of one another, and finish with blocks of `w` nights in a row, each starting where the last ended, moving one extra step whenever the blocks come back to the start. Then loads differ by at most 1, so the largest is the average rounded up, at most `k`.

## Writing The Solution

Read the input, call `nightSignals`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:night-codes-limited-lamp-fuel-run]]

The time complexity is O(n·w²), w is the largest code length and the extra space is O(n·w).

Common mistake: taking the codes of the last size in dictionary order, which overloads night 1.

**First count to find the bound, then spread the load evenly to reach it.**
