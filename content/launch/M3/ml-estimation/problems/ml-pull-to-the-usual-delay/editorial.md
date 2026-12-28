## Problem

**Find each train's most believable delay when the readings are noisy and a usual delay is already believed.**

```text
Input              Output
2                  16.000000 10.000000 7.000000
3 3 10.0 4.0 4.0   0.666667 0.000000 0.500000
0 0 2              33.000000
16.0 22.0 4.0      0.181818
2 1 30.0 2.0 6.0
0 0
41.0 52.0
```

With equal deviations the usual delay 10 counts as one reading, so train 0 averages 10, 16 and 22 to 16, and the empty train stays at 10.

## Understand The Problem

- `spread` is about the trains: how different their true delays are.
- `noise` is about one reading: how far it falls from its own train's true delay.
- The trust is a share from 0 to 1, and depends on the count, not on the readings.

> **Note:** Such an estimate is called MAP, from maximum a posteriori. For a bell curve the peak is also the mean of the updated belief.

## Coming Up With The Solution

### Example 1: one new train

Usual 20, spread 3, noise 6, readings 32 and 38. The usual delay counts as 36 / 9 = 4 readings. The believed delay is (4 · 20 + 32 + 38) / 6 = 25, and the trust is 2 / 6.

**Why this example?** The plain average is 35, yet two noisy readings move the belief only a third of the way.

### Brute force

Search the peak for each train, reading the whole register again every time. With 20,000 trains and 60,000 readings that is over a billion looks for one step of the search.

### Optimal

The log of the product is a sum of squared gaps with a minus sign. Its slope is zero where the pulls balance: `(usual - θ) / spread²` plus the sum of `(x - θ) / noise²`. So `θ` is `usual` plus the sum of `x - usual`, divided by the count plus `noise² / spread²`. Counts and sums of all trains come from one pass with `np.bincount` and `minlength`.

## Writing The Solution

Read the input, call `believed_delays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + g) and the extra space is O(g).

Common mistake: Using the standard deviations as they are. The pull of each side is 1 over its variance, so both must be squared.

**A prior is a handful of extra readings; count them and take the average.**
