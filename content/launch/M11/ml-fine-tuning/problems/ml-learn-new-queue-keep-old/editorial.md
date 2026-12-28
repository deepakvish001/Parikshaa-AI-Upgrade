## Problem

**Fit the new queue while holding the weights the old queue used most, and pick the weakest hold that keeps the old loss within its limit.**

```text
Input         Output
2             0.800000000 1.885813149
2 2 2 2 0.5   0.800000000 0.263840830
2.00 1.00     2 1.000000000 1.117647059
1 0 2         2.000000000
0 2 2         2.000000000
2 0 0         0 1.000000000
0 1 3
1.00 4.00
1 1 1 1 1.0
1.00
1 1
1 5
1.00
```

Here the columns do not mix, so each weight is alone: the first is λ / (2 + 0.5λ) and the second (1.5 + 2λ) / (0.5 + 2λ). Strength 4 gives 1 and 1.1176.

## Understand The Problem

- The limit is measured from the old weights' own loss, which need not be 0.
- The pick is a place in the list as it was given, counted from 1.
- The new loss can only grow with the strength, so the smallest strength that fits also has the least new loss of those that fit.

> **Note:** In real networks the importance comes from squared gradients (the Fisher information). For this linear model with unit noise it is just the mean of the squared inputs.

## Coming Up With The Solution

### Example 1: one weight held at 1

Old weight 1 with importance 4. The new ticket has x = 2 and y = 10. The equation is (4 + 4λ) w = 20 + 4λ. With λ = 1 the weight is 24 / 8 = 3; with λ = 3 it is 32 / 16 = 2.

**Why this example?** The answer is a weighted mean of the new wish 5 and the old weight 1, which shows what the strength does.

### Brute force

Build the equations again for every strength and solve them with loops. With 1000 strengths and 30 weights this repeats the same sums a thousand times.

### Optimal

The slope of J is XᵀX w/n − Xᵀy/n + λF(w − w0). Set it to zero and collect w on the left. The matrix is positive definite because every F is above 0, so there is one answer even when the new tickets are few. The two parts from the new data do not depend on the strength: build them once and solve all systems as one stack. Then compare each old loss with the limit and take the smallest strength among those that fit.

## Writing The Solution

Read the input, call `learn_and_keep`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n·d² + s·d³ + s·(m + n)·d) and the extra space is O(s·d² + s·(m + n)).

Common mistake: Searching the strengths by halves. The old loss can fall and rise again, because F ignores how weights work together and w0 may not be the old optimum.

**Hold each weight as hard as the old task needs it, then check the old task itself.**
