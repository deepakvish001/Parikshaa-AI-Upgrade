## Problem

**Fix the program so it prints the cost of all cupcakes with their boxes.**

```text
Input    Output
30 5 4   140
```

Each cupcake with its box costs 35, and there are 4, so the total is 140.

## Understand The Problem

- `p` is paid for every cupcake.
- `b` is also paid for every cupcake, because each has its own box.
- `n` is the number of cupcakes.

> **Note:** The program has no error message. It runs and prints a number, only the number is wrong.

## Coming Up With The Solution

### Example 1: three cupcakes

Take a cupcake of 12, a box of 3 and 3 cupcakes. The starter works out 12 + 3 * 3 = 21. By hand, three boxed cupcakes cost 15 + 15 + 15 = 45.

**Why this example?** A small order done by hand shows at once that the starter is wrong.

### Brute force

You could add the cake price and the box price again and again, once for each cupcake. It is right, but one line of arithmetic does it.

### Optimal

The starter multiplies before it adds, so only `b` is taken `n` times. Put brackets around `p + b`. Then that sum is worked out first and is multiplied by `n`.

## Writing The Solution

The input is already read for you. Write the rest in place of the comment.

[[code-tabs]]

## Testing / Reflection

[[visual:bakery-boxed-cupcakes-wrong-to-run]]

The time complexity is O(1) and the extra space is O(1).

Common mistake: trusting a program because it runs without an error.

**When you want a sum multiplied, put the sum in brackets.**
