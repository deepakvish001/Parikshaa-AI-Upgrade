## Problem

**Run the two moves of each round, with the second one solved exactly.**

```text
Input                   Output
1                       1.552786405 0.776393202 0.000000000
2 3 1 1.0 1.0 1.0 1.0   23.438157781
0 0 1
10.0 2.0
1.0 1.0 0.0
0.0 -2.0 1.0
```

The first move gives (5, 3, 1). After the cut by 1, sensor 0 is (4, 2) with length 4.4721; it keeps 3.4721 of it, a share of 0.7764. That makes (3.1056, 1.5528), and half of it is 1.5528 and 0.7764.

## Understand The Problem

- The miss is divided by `n`, so its slope is too.
- A sensor's readings can stand anywhere, so lengths come from a grouped sum.
- The step multiplies `a` and `c` in the cuts, and `b` in the divisor.

> **Note:** The step on the corners is solved exactly, so zeros are real zeros and the reading can be switched off.

## Coming Up With The Solution

### Example 1: one sensor with two readings

Take v = (3, 5), step 1, a = 1, b = 0, c = 1. The cut gives (2, 4) with length 4.4721. The sensor keeps 3.4721 / 4.4721 = 0.7764 of it: (1.5528, 3.1056). In the other order the result is (1.4855, 3.1425), which is not the lowest point.

**Why this example?** It shows that the order of the two cuts matters.

### Brute force

Guess the new length of each sensor and halve the range 100 times, with plain loops for the rest. On 300 rows, 200 readings and 1000 rounds the loops alone take 120 million steps.

### Optimal

Set the slope to 0 for the entries of one sensor that are not 0. An entry obeys `z * (1 + step * b + step * c / length) = v - step * a * sign(z)`. The right side is the cut entry, so z points along the cut row. Taking the length of both sides gives `length * (1 + step * b) = cut length - step * c`. If the right side is not positive, the sensor is 0. This gives the three operations in their order: cut, shorten, divide.

## Writing The Solution

Read the input, call `train`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(rounds · n · d) and the extra space is O(n + d).

Common mistake: Adding `a * sign(w)` to the slope. The weight then jumps from one side of 0 to the other and never becomes 0.

**Step on the smooth part, then solve the corner part exactly.**
