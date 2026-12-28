## Problem

**Find after how many steps gradient descent gets away from a pass, and along which axis.**

```text
Input      Output
3          7 1
2 0.5 1    -1 -1
1 -2       5 0
0.9 0.01
1 0.5 1
3
0.7
2 0.5 10
6 -1
0.5 0.5
```

The falling axis of case 1 doubles its 0.01 each step, so 0.64 is still inside and 1.28, after 7 steps, is out.

## Understand The Problem

- Each axis moves on its own, so there is one count for each axis and the smallest wins.
- An axis at 0 stays at 0, even on falling ground.
- A rising axis can carry the walk out as well, when the step is too long for it.

> **Note:** This is why a flat loss does not prove that training is over. The start of a fall can hide behind millions of flat steps.

## Coming Up With The Solution

### Example 1: one axis, s = 0.5, h = -1, start 0.2, fence 1

The factor is 1.5. The sizes are 0.2, 0.3, 0.45, 0.675, 1.0125: out after 4 steps. The formula says ln 5 / ln 1.5 = 1.609 / 0.405 = 3.97, rounded up 4.

**Why this example?** The quotient is just under a whole number, so rounding down would be one step short.

### Brute force

Multiply every axis by its factor until one passes the fence. With a growth of one part in $10^{12}$ this takes $10^{14}$ steps and more.

### Optimal

One step multiplies $w_i$ by $1 - s h_i$. Its size is $1 + x$ with $x = \max(-s h_i,\ s h_i - 2)$, and the axis grows only if $x > 0$. Out means $|w_i| (1 + x)^k \ge R$, so $k$ is $(\ln R - \ln |w_i|) / \ln(1 + x)$ rounded up. `log1p` keeps the digits of a tiny $x$, and the difference of two logarithms avoids the quotient $R / |w_i|$, which can overflow. Treat a start that is already out first.

## Writing The Solution

Read the input, call `leaves_the_pass`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(d) and the extra space is O(d).

Common mistake: Writing `log(1 + x)`. For $x = 10^{-12}$ the sum keeps only about four digits of $x$, and the count is wrong by billions.

**Growth by a fixed factor is a straight line in the logarithm, so ask the logarithm for the time.**
