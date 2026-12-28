## Problem

**Repair a mini-batch loop so that every ride learns from its own answer, in the order each epoch asks for.**

```text
Input            Output
2                1.00000000
2 1 1 2 1 0.25   0.00000000
1.00 2.00        1.00000000
-1.00 -2.00      1.00000000
0.00             0.00000000
0.00             1.00000000
1 0
2 1 1 2 1 0.25
1.00 2.00
-1.00 -2.00
0.00
0.00
0 1
```

The two rides sit in one batch, so mixing must change nothing: W becomes 1 and the loss 1. The found program goes the wrong way, to W = -1.

## Understand The Problem

- An order holds numbers of the rides as given, not of the rides as the last epoch left them.
- The short last batch is divided by its own number of rides.
- The noted loss uses the rides in their first order, so it was always honest.

> **Note:** The loss really falls, which is why this fault lives long. A model that gets random answers still learns the bias.

## Coming Up With The Solution

### Example 1: three rides, order 2, 0, 1

The features come as x2, x0, x1. The found loop pairs them with y0, y1, y2, so not one ride meets its own answer. The right loop pairs them with y2, y0, y1.

**Why this example?** With three rides turned in a ring you can see that every pair is broken.

### Brute force

Follow the order ride by ride with plain loops. It is right, but slow in Python for thousands of rides.

### Optimal

Index both arrays with the same order, `X[order]` and `Y[order]`, and cut both at the same places. Do not write the mixed arrays back into `X` and `Y`, or the next order works on mixed rides.

## Writing The Solution

Read the input, call `train`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(epochs · n · d · k) and the extra space is O(n · (d + k)).

Common mistake: Moving the answers with the inverse order. It passes when the order only swaps two rides.

**Features and answers travel together or not at all.**
