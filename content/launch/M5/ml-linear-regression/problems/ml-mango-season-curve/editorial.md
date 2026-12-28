## Problem

**Learn a smooth price curve from noisy days and give its value on days without a price.**

```text
Input                                                         Output
1                                                             56.000000000 41.000000000 41.000000000 49.000000000
10 4
1 2 3 5 6 8 10 12 13 14
89.00 76.00 65.00 49.00 44.00 40.00 44.00 56.00 65.00 76.00
4 7 9 11
```

The rows lie exactly on 40 plus the squared distance from day 8, so the fitted curve returns 56, 41, 41 and 49 on the four new days.

## Understand The Problem

- The rows hold noise, so passing through every dot is not the goal.
- A curve with at most two turns is a polynomial of degree 3 at most.
- The bar compares your miss with the spread of the curve itself, case by case.

> **Note:** The model is called linear because the unknown weights are only multiplied by columns and added. The columns themselves may be bent as you like.

## Coming Up With The Solution

### Example 1: three days near serial number 45000

Take days 45000, 45010, 45020. The middle is 45010 and half the width is 10, so they become -1, 0 and 1. Their squares are 1, 0, 1 and their cubes -1, 0, 1. A new day 45015 becomes 0.5, with square 0.25 and cube 0.125.

**Why this example?** It shows that huge day numbers turn into small columns which look clearly different from each other.

### Brute force

Try many curves by hand and keep the one with the smallest error. With four unknown numbers even 100 values each means 100 million curves for every case.

### Optimal

Shift and scale the days with the first and last known day. Build the columns 1, z, z squared and z cubed. Solve least squares once. Build the same columns for the new days, with the shift and scale of the known days, and multiply by the weights.

## Writing The Solution

Read the input, call `season_price`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + q) and the extra space is O(n).

Common mistake: Taking the cube of 45210 as it is. The four columns become almost the same direction, and the solver loses or drops the part that bends.

**Bend the columns, keep the weights linear, and scale before you raise to a power.**
