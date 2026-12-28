## Problem

**Train a small network from nothing on known pots and say for new pots whether they crack, at least 84 percent right.**

```text
Input
1
31 12 6 5
1125.2 17.42 11.72 3.69 1.342 10.72 7.79 59.6 0.219 58.3 1
948.2 16.19 9.94 6.48 2.034 7.14 8.19 38.4 0.264 29.3 0
...
1132.8 17.33 11.50 3.67 1.416 10.85 7.76 58.4 0.209 58.7
...

Output
1 0 1 0 1
```

Only the first two training pots and the first new pot are shown; the whole input stands in the statement. The 18 known pots carry their labels at the end of the line, the 5 new ones have none, and the output says 0 or 1 for each of the 5.

## Understand The Problem

- The ten numbers have very different sizes; scaling comes first.
- The validation pots choose the epoch; they are never trained on.
- Some labels are wrong, so 100 percent on the training pots is not the goal.

> **Note:** Our program gets about 90 percent or more on the large kilns, a straight line about 55, a vote of the 15 nearest known pots about 75. With ten numbers even the nearest pot is far away, so memory alone is not enough.

## Coming Up With The Solution

### Example 1: scaling one pot

Training heats 1000, 1050 and 1100 have the mean 1050 and the spread 40.8. A pot of 1100 becomes 1.22, a new pot of 1000 becomes -1.22. With a weight of 1, `tanh` gives 0.84 and -0.84; without scaling it gives 1 for both.

**Why this example?** Two pots that look the same after the first layer can never get different answers.

### Brute force

The same loop in plain Python, pot by pot. It works on 600 pots but is far slower than whole batches as arrays.

### Optimal

Scale all three sets with the training mean and spread (a spread of 0 becomes 1). Start from random weights. In each epoch shuffle, and for each batch go forward, take $p - y$ back through the layers and step with momentum. After the epoch measure the validation loss, copy the weights if it is the best, and stop after 50 epochs without a better one.

## Writing The Solution

Read the input, call `learn_and_tell`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(epochs * n * hidden) and the extra space is O(n * hidden).

Common mistake: Scaling the new pots by their own mean, or not at all. The weights know only the training scale.

**The formulas are half of training; scaling, watching and keeping the best epoch are the other half.**
