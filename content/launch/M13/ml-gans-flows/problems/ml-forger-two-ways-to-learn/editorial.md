## Problem

**Find the inspector's loss, the forger's two losses and the slopes of those two by each fake's score, without overflow.**

```text
Input                   Output
1                       1.121150 -0.711112 1.044446
2 3                     -0.166667 -0.039734 -0.243686
2.0000 0.0000           -0.166667 -0.293599 -0.089647
0.0000 -2.0000 1.0000
```

The three fakes have beliefs 0.5, 0.119203 and 0.731059. Loss A's slopes are these beliefs with a minus sign, divided by 3; loss B's use one minus the belief.

## Understand The Problem

- A score is any real number; the belief is its sigmoid.
- The slope has one value per fake, and each holds the factor 1/m of the mean.
- Both slopes are never positive: both losses fall when the fake's score rises.

> **Note:** The two losses agree on the direction and differ in the strength. That is the whole reason for the second one.

## Coming Up With The Solution

### Example 1: two fakes on a table

Take fakes with scores 0 and -4. The beliefs are 0.5 and 0.017986. Loss A has slopes -0.25 and -0.008993; loss B has -0.25 and -0.491007. The bad fake gets almost no push from loss A and the strongest push from loss B.

**Why this example?** The second fake is the one that needs to improve, so it shows the difference at once.

### Brute force

Loop over the scores with one safe formula for positive scores and another for negative ones. It is right; the way below needs one formula for both signs.

### Optimal

Write `-log sigmoid(s)` as `log(1 + e^(-s))` and `log(1 - sigmoid(s))` as `-log(1 + e^s)`. NumPy's `logaddexp(0, x)` gives `log(1 + e^x)` for any x, because it takes the larger exponent out first. The slope of `log(1 + e^x)` is the sigmoid of x. So loss A has slope `-sigmoid(f) / m` and loss B has slope `-sigmoid(-f) / m`.

## Writing The Solution

Read the input, call `forger_losses`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: Computing the belief first. At score 40 the belief is stored as exactly 1, one minus it is 0, and the logarithm is minus infinity.

**Keep the scores and never take the logarithm of a finished sigmoid.**
