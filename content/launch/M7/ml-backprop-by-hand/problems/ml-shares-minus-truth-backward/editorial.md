## Problem

**Find the cross-entropy loss of a batch of scores and how that loss changes with every score.**

```text
Input          Output
1              500.346574
2 2 mean       -0.250000 0.250000
5.00 5.00      0.500000 -0.500000
1000.00 0.00
0 1
```

In row 2 the wrong class has a share of almost 1, so its gradient is 1 and the right class gets -1. The mean over two rows halves both.

## Understand The Problem

- A minus sign says: raise this score and the loss falls.
- The gradients of one row always add up to 0.
- No cell is larger than 1 in size, however large the loss is.

> **Note:** The gradient stays gentle even when the loss is 1000. That is why softmax and cross-entropy are worked out together and not one after the other.

## Coming Up With The Solution

### Example 1: one row, three classes

Scores 0, 0 and 0.6931 have the powers 1, 1 and 2, so the shares are 0.25, 0.25 and 0.5. The right class is the first. The loss is -log 0.25 = 1.386. The gradient is -0.75, 0.25, 0.5.

**Why this example?** The powers are whole numbers, so every share can be checked in your head.

### Brute force

Work out each share from its differences to all the other scores. With 30 rows and 1000 classes that is 30 million powers.

### Optimal

Write a row's loss as $-s_y + \log \sum_j e^{s_j}$. The slope of the log part for $s_c$ is $p_c$, and the first part gives -1 for the right class. So the gradient is the shares with 1 taken off at $y$. Take the largest score off each row first: the powers stay at 1 or below and the sum at 1 or above. For a mean, divide every cell by $n$ as well.

## Writing The Solution

Read the input, call `loss_and_push`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · k) and the extra space is O(n · k).

Common mistake: Taking the log of the share. For a score 1000 below the top the share is stored as 0, and its log is minus infinity.

**The push on each score is the share it has minus the share it should have.**
