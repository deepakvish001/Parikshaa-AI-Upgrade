## Problem

**Wander through a joint normal distribution by renewing one dial at a time, and report the mean and covariance of the settings.**

```text
Input     Output
1         0.62500000 -0.06250000
2 1 2 0   0.14062500 0.21093750
0 0       0.21093750 0.31640625
4 2
2 4
9 2
4 2
1 -1
```

Dial 0 gets mean -(2 × 2) / 4 = -1 and deviation 1 / √4 = 0.5, so 4 takes it to 1. Dial 1 gets mean -0.5 and lands on 0.5.

## Understand The Problem

- A dial's own old value never matters for its new one.
- The deviation of a dial is the same in every round; only its mean moves.
- `skip` leaves out whole rounds, for all robots.

> **Note:** The spread of a dial with the others fixed is never larger than its spread when they are unknown.

## Coming Up With The Solution

### Example 1: two dials, one round

Take mu = (1, 1), L with rows (1, 0.5) and (0.5, 1), and a start (0, 3). Dial 0 has mean 1 - 0.5 × 2 = 0. With z = 1 it lands on 1. Now dial 0 is exactly at its mu, so dial 1 has mean 1, and z = -1 puts it at 0.

**Why this example?** It shows that dial 1 uses the new 1 and not the old 0.

### Brute force

Go robot by robot, dial by dial, and add up the linear term with a loop. That is right, but spends its time in Python instead of in the arrays.

### Optimal

Hold all other dials fixed. The exponent is then -L[j, j] / 2 times the square of the distance of dial `j` from its mean, plus a constant. This gives variance 1 / L[j, j] and a mean pulled by the row of `L`. Work with distances from `mu`, and prepare the pull of each row once. In every round overwrite column after column for all robots. The next column then sees the new values by itself.

## Writing The Solution

Read the input, call `turn_dials`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(T c d^2) and the extra space is O(T c d).

Common mistake: Computing the whole round from the old settings. The numbers look fine, but they settle on a different covariance.

**One coordinate at a time, always from the newest neighbours.**
