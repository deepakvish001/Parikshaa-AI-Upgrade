## Problem

**Mix the loss against the labels with a warmed distance to the teacher, and give the slope for every student logit.**

```text
Input           Output
1               0.69314718 0.04095630 0.36705174
1 2 2.00 0.50   -0.32142857 0.32142857
0
0.00 0.00
0.6400 0.3600
```

The warm teacher is 4/7 and 3/7 while the student says one half each. Label and teacher both want the first answer higher, so its slope is negative.

## Understand The Problem

- The student is used twice: cold for the labels and warm for the teacher.
- A root lifts small chances, but 0 stays 0.
- The teacher is fixed: it gets no slope.

> **Note:** Dividing teacher logits by $T$ and raising its chances to $1/T$ are the same thing, because $\exp(l / T) = \exp(l)^{1/T}$ and the rest cancels.

## Coming Up With The Solution

### Example 1: a sure teacher, T = 2

Chances 0.81 and 0.19 become 0.9 and 0.436 and then 0.674 and 0.326. An even student has u = 0.5 each. Its soft slope for the first logit is 2 · (0.5 - 0.674) = -0.35.

**Why this example?** It shows both jobs of the temperature: the weaker answer rises from 0.19 to 0.326, and the slope is scaled back.

### Brute force

Work row by row with lists and skip the zeros. The numbers are right, but 30,000 cells in plain Python on every step are slow.

### Optimal

One function gives stable log-chances: subtract the row's largest logit, then the log of the sum. Call it on `s` and on `s / T`. Raise the teacher's table to $1/T$ and divide each row by its sum. Take its log only where it is above 0. For one row the slope of the hard loss is $p$ minus 1 at the label; that of the soft loss is $T^2 \cdot (u - v) / T$. Mix them and divide by $n$.

## Writing The Solution

Read the input, call `student_loss`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · k) and the extra space is O(n · k).

Common mistake: Leaving $T^2$ out of the slope. The loss looks right, yet the teacher is hardly heard at a high temperature.

**Warm both sides alike, then pay the temperature back.**
