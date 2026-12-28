## Problem

**Train a small network from nothing on known pots and say for new pots whether they crack, at least 82 percent right.**

```text
Input            Output
1                1 0 1 0 1
3 12 6 5
952.7 7.46 1
1150.2 8.16 0
1150.2 22.86 1
946.6 21.38 0
971.1 7.51 1
1132.5 8.35 0
1130.5 23.08 1
967.9 21.17 0
958.3 6.92 1
1125.2 8.46 0
1130.0 21.40 1
951.0 23.10 0
950.5 8.92 1
1154.0 7.52 0
1137.4 23.25 1
955.0 22.96 0
962.9 8.30 1
1135.7 7.33 0
950.5 7.73
1132.7 8.85
1135.7 21.97
957.6 21.90
958.6 8.30
```

The labels follow four heaps in which opposite corners agree, and the network learns to answer 1 for hot and wet or cool and dry.

## Understand The Problem

- The two numbers have very different sizes; scaling comes first.
- The validation pots choose the epoch; they are never trained on.
- Some labels are wrong, so 100 percent on the training pots is not the goal.

> **Note:** Our program gets about 90 percent or more on the large kilns, a straight line at most about 76. The bar lies between them on purpose.

## Coming Up With The Solution

### Example 1: scaling one pot

Training heats 1000, 1050 and 1100 have the mean 1050 and the spread 40.8. A pot of 1100 becomes 1.22, a new pot of 1000 becomes -1.22. With a weight of 1, `tanh` gives 0.84 and -0.84; without scaling it gives 1 for both.

**Why this example?** Two pots that look the same after the first layer can never get different answers.

### Brute force

The same loop in plain Python, pot by pot. It works on 200 pots but is far slower than whole batches as arrays.

### Optimal

Scale all three sets with the training mean and spread (a spread of 0 becomes 1). Start from random weights. In each epoch shuffle, and for each batch go forward, take $p - y$ back through the layers and step with momentum. After the epoch measure the validation loss, copy the weights if it is the best, and stop after 50 epochs without a better one.

## Writing The Solution

Read the input, call `learn_and_tell`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(epochs * n * hidden) and the extra space is O(n * hidden).

Common mistake: Scaling the new pots by their own mean, or not at all. The weights know only the training scale.

**The formulas are half of training; scaling, watching and keeping the best epoch are the other half.**
