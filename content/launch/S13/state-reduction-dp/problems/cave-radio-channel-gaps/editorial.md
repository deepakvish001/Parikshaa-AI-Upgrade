## Problem

**Give each cave a channel so that joined caves keep their gap and the total power is the smallest.**

```text
Input       Output
5           39
1 3 7 9 4
1 2 3
1 3 3
2 4 2
3 5 1
```

Cave 1 needs only 1 unit for each channel, so it goes up to channel 6. The hungry caves 3 and 4 stay on channel 1. The total is 39.

## Understand The Problem

- The rule is only about caves joined by a tunnel.
- The gap is a least difference: a larger one is fine.
- Channels have no upper end, so you must find one yourself.

> **Note:** The sum of the gaps is bounded, not each channel.

## Coming Up With The Solution

### Example 1: a star

Cave 1 with power 1 is joined to cave 2 (power 5, gap 2) and cave 3 (power 5, gap 1). Cave 1 may need 1 + 3 + 1 = 5 channels. If caves 2 and 3 take channel 1, cave 1 takes channel 3. The total is 5 + 5 + 3 = 13.

**Why this example?** The limit 5 is safe, and the best plan stays below it.

### Brute force

Allow all channels up to a safe limit for every cave. The limit can be 200000, so 40000 caves give 8 · 10^9 cells.

### Optimal

In a best plan no cave can move to a lower channel. So every lower channel is blocked by a neighbour, and a tunnel blocks at most `2 * gap - 1` of them. The lists of all caves have about `4 * G` cells together, where `G` is the sum of the gaps. A child with `s` channels changes only the first `s + gap - 1` channels of its parent. On higher ones it takes its smallest value, which is added once.

## Writing The Solution

Read the input, call `leastPower`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cave-radio-channel-gaps-run]]

The time complexity is O(n + G), G is the sum of the gaps and the extra space is O(n + G).

Common mistake: correcting the whole list of the parent for every child. A star then costs a square.

**Bound each state by what its neighbours can block, then add up.**
