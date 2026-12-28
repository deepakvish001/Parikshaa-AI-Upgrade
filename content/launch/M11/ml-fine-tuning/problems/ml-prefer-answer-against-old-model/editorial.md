## Problem

**Turn token log-probabilities of two models into one loss and one push for each pair of answers.**

```text
Input               Output
1                   0.31326169
1 3 0.50            0.13447071
0 1 1
-9.00 -1.00 -2.00
-3.00 -1.50 -2.50
0 1 0
-9.00 -3.00 -5.00
-3.00 -2.00 -1.00
```

The gains are 1 and -1, so h is 2. With beta 0.5 the loss is log(1 + exp(-1)) = 0.313262 and the push 0.134471.

## Understand The Problem

- Only places with mask 1 enter the sum.
- A gain above 0 says the new model likes this answer more than the old one did.
- The push shows how strongly a pair still asks for a change.

> **Note:** At the very start both models are the same, so every h is 0, every loss is log 2 and every push is half of beta.

## Coming Up With The Solution

### Example 1: a pair the wrong way round

Take beta 1. The picked answer has gain -1 and the other gain 1. Then h is -2, the loss is log(1 + exp(2)) = 2.126928, and the push is 0.880797. After training h may be 2: the push is then 0.119203, and this pair is almost left alone.

**Why this example?** It shows how the push fades as the new model moves away from the old one in the right direction.

### Brute force

Add token by token in Python for every pair. The steps are the same, but each costs far more than inside NumPy.

### Optimal

Multiply each difference by its mask and add along the token axis: two arrays of `n` gains. Let `z = beta * h`. The loss of a pair is log(exp(0) + exp(-z)). Its slope in `h` is minus `beta` times the sigmoid of `-z`; the log of that sigmoid is minus log(exp(0) + exp(z)). Both are safe with `logaddexp`.

## Writing The Solution

Read the input, call `push_of_pairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n L) and the extra space is O(n L).

Common mistake: Dividing the gain by the number of tokens. The probability of an answer is a product over its tokens, so its log is a sum.

**The old model is the zero mark: only movement away from it counts.**
