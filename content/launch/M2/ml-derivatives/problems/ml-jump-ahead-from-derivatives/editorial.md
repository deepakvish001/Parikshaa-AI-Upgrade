## Problem

**From one moment's value and derivatives, guess the value `d` later with more and more orders, and find the first order that is close enough.**

```text
Input                     Output
1                         3
3 0.50 1.648721 0.01000   1.000000000 1.500000000 1.625000000 1.645833333
1 1 1 1
```

The numbers are those of $e^x$ at 0, where every derivative is 1. Order 3 gives 1.645833 and the truth is 1.648721.

## Understand The Problem

- Order 0 uses no derivative at all, so there are K + 1 guesses.
- A negative `d` turns the sign of every odd piece.
- "Close" means a distance, so a guess below the truth is measured the same way.

> **Note:** Gradient descent trusts order 1 only. That is why its steps must be small.

## Coming Up With The Solution

### Example 1: a ball thrown up

Place 2, speed 10, second derivative −10, d = 0.4. Order 0: 2. Order 1: 2 + 4 = 6. Order 2: 6 − 10·0.16/2 = 5.2. All later derivatives are 0, so 5.2 is exact.

**Why this example?** It has a real meaning, and the third piece shows where the 2 below comes from.

### Brute force

For each order start again and add all its pieces. That repeats the same work about K²/2 times.

### Optimal

The order k guess is the one before plus $f_k d^k / k!$. The weight $d^k / k!$ is the last weight times d/k, so one running product gives all weights and one running sum gives all guesses. Then look for the first distance not above `tol`.

## Writing The Solution

Read the input, call `step_by_step_guess`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(K) and the extra space is O(K).

Common mistake: Building k! in whole numbers. From 21! on it does not fit in `int64` and turns into nonsense without a warning.

**Every order adds one piece, and k! is there because d to the power k was differentiated k times.**
