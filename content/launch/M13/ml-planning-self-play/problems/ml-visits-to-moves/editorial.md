## Problem

**Mix noise into the first guess over the legal moves, and turn the counts of the search into chances at a given temperature.**

```text
Input             Output
1                 0.562500 0.218750 0.000000 0.218750
2 4 0.25          0.325000 0.275000 0.225000 0.175000
1 0.5             0.500000 0.166667 0.000000 0.333333
0.5 0.1 0.2 0.2   0.642857 0.071429 0.000000 0.285714
0.4 0.3 0.2 0.1
0.3 0.4 0.2 0.1
0.1 0.2 0.3 0.4
1 1 0 1
1 1 1 1
30 10 0 20
9 3 0 6
```

One move of board 1 is illegal, so guess and noise are both divided by 0.8 before they are mixed. Its temperature 1 gives plain shares of the 60 looks.

## Understand The Problem

- Guess and noise are cleaned separately, then mixed.
- Each board has its own temperature.
- A board without looks falls back to its mixed guess.

> **Note:** Noise at the top keeps the program curious while it trains. In a real match one sets `eps` to 0 and the temperature to 0.

## Coming Up With The Solution

### Example 1: a board with three moves

The looks are 8, 4 and 0. At temperature 1 the chances are 2/3, 1/3 and 0. At 0.5 the squares of 1 and 0.5 are 1 and 0.25, so the chances are 0.8, 0.2 and 0. At 0 the first move gets everything.

**Why this example?** The same counts become bolder as the temperature falls, and the last step is the limit of the others.

### Brute force

Loop over boards and moves. It is right when the counts are divided by the largest first, and fast enough here; with arrays the same steps are shorter to write.

### Optimal

Set illegal places to 0, divide each row by its sum, and use even shares where the sum is 0. Mix. For the chances take `(log N - log max N) / tau` on the moves with looks; the largest value is 0, so `exp` cannot overflow. Choose the rows with temperature 0 and the rows without looks by masks, then divide by the row sums.

## Writing The Solution

Read the input, call `root_policy`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(B * A) and the extra space is O(B * A).

Common mistake: Computing `N ** (1 / tau)` directly. A million to the power 10,000 is infinity, and infinity divided by infinity is not a number.

**Compare with the largest first, take the power second.**
