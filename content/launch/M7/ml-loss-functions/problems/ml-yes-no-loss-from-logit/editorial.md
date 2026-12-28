## Problem

**From raw scores and 0 or 1 labels, find the loss of every pot and the mean, right even for scores of size 1000.**

```text
Input            Output
1                2.079442 0.693147 0.000000 3000.000000
4 3              750.693147
0 0 1000 -1000
1 0 1 1
```

Two pots have logit 0, where both answers have the chance 0.5 and the loss 0.693147. The weight 3 makes the cracked one 2.079442. The last pot cracked although the model said a sure no, and pays 3000.

## Understand The Problem

- The weight touches only the rows with label 1.
- The mean divides by `n`.
- A sure and wrong logit costs about its own size, which is a normal number.

> **Note:** Training is fed by these numbers. One `inf` in a batch turns the mean, the slopes and then every weight of the model into `nan`.

## Coming Up With The Solution

### Example 1: one pot, logit -3, cracked

The chance is 1 / (1 + 20.0855) = 0.047426, and minus its log is 3.048587. The joined form gives log(1 + 20.0855) = 3.048587 too. For logit -1000 the first way takes the log of 0, while the second gives 1000.

**Why this example?** Both ways agree on calm numbers, so the fault stays hidden until a logit is large.

### Brute force

Use decimal numbers of 60 digits and the formula as it stands. It is right, but each `exp` and log is thousands of times slower.

### Optimal

Put $p$ into the formula by hand. For a yes the loss is $\log(1 + \exp(-z))$ and for a no $\log(1 + \exp(z))$. NumPy's `logaddexp(0, a)` finds $\log(\exp(0) + \exp(a))$ from the larger of the two powers, so nothing overflows. Weight the yes rows, add both parts and take the mean.

## Writing The Solution

Read the input, call `yes_no_bill`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Clipping the chance to `1e-12`. The `inf` is gone, but every very wrong answer now costs 27.6, whether the logit was 30 or 1000.

**Simplify the log and the exp on paper before the computer sees them.**
