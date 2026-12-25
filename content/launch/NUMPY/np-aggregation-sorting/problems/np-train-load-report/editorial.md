## Problem

**From boardings, exits and kilometre marks, find the load after each station, the gaps and the passenger-kilometres.**

```text
Input    Output
1        10 8 10
3        5 5
0 5 10   90
10 0 2
0 2 0
```

The loads are 10, 8 and 10; only the first two travel, each for 5 km, so the work is 90.

## Understand The Problem

- `on - off` is the change at a station, not the number on board.
- There is one gap fewer than there are stations.

> **Note:** the people on board after the last station travel no further.

## Coming Up With The Solution

### Example 1: two stretches

Take marks `1, 4, 6`, boardings `5, 2, 0` and exits `0, 3, 4`. The changes are `+5, -1, -4`, so the loads are `5, 4, 0`. The gaps are 3 and 2. Work is 5 × 3 + 4 × 2 = 23.

**Why this example?** the gaps differ, so each stretch needs its own load.

### Brute force

Keep one counter, walk station by station, and before changing it add the counter times the distance just travelled. It costs one pass, but it is a Python loop over every station.

### Optimal

`np.cumsum(on - off)` produces every load at once. `np.diff(km)` produces the `n - 1` gaps. Gap `i` is ridden by `load[i]`, so multiply `load[:-1]` by the gaps and add. Keep the integers wide: loads can grow into the millions.

## Writing The Solution

Read the input, call `load_report`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: pairing the gaps with `load[1:]`, which shifts every stretch by one station.

**`cumsum` turns changes into states and `diff` turns positions into steps.**
