## Problem

**Shift each channel by a power of two so that the largest activation peak times the largest weight peak is as small as possible, with the smallest P and the least shifting among the best.**

```text
Input     Output
1         120.000000000 10.000000000 2
3 2
40 6 10
3 12 5
```

Only channel 1 has a tall activation. Four times smaller, it is level with channel 3, and its weight peak just reaches the 12 that was there already.

## Understand The Problem

- One largest peak is taken over all activations and one over all weights; they may come from different channels.
- A negative k moves size from the weights to the activations.
- P is chosen before the sum: a smaller sum never makes up for a larger P.

> **Note:** The real method uses any real factor. Powers of two only change exponents or shift whole numbers, so they lose nothing.

## Coming Up With The Solution

### Example 1: two channels, E = 1

Take a = (8, 2) and w = (1, 6). With both k at -1 the peaks are P = 16, Q = 3: 48. Passing 16 puts channel 1 at 0: P = 8, still Q = 3: 24. Passing 8 puts it at 1: P = 4, Q = 3: 12. Now both channels stand at 4, and channel 1 can go no further. The answer is 12, with k = (1, -1).

**Why this example?** Q does not grow at all until the end, so the lowest P is best, and the walk stops at a limit.

### Brute force

Try all choices of k together. With E = 8 that is 17 choices for each channel, hopeless beyond a handful of channels.

### Optimal

For a fixed limit on P the channels are free of each other, and each takes the lowest k that respects the limit, since that keeps its weight peak low. Only the values `a / 2^k` matter as limits. Sort them from high to low. Passing one raises its channel by one step, so Q is a running maximum, read before each group of equal values. Limits below `max(a) / 2^E` are out of reach. Take the last smallest product. Then every channel has a range of allowed k, and the one nearest to 0 is cheapest.

## Writing The Solution

Read the input, call `move_peaks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n E log(n E)) and the extra space is O(n E).

Common mistake: Balancing each channel by itself. A quiet channel does not need balance; it only has to stay under both peaks.

**Fix one of two linked peaks, and the other becomes a simple running maximum.**
