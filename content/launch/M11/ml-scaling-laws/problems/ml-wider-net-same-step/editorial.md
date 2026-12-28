## Problem

**Build a three-layer straight net in two ways, take one gradient step on one example and report how much the output moved.**

```text
Input         Output
1             1.000000000 -0.316000000 0.707106781 -0.132759298
2 1 1 0.1 0
1
1
1
1 0
0 1
1 1
```

With two units and base width 1, the plain output starts at 1 and the step lowers it; muP starts the output layer smaller, so its output and its step are both different numbers.

## Understand The Problem

- `n0` only enters through $m = n / n_0$; at $n = n_0$ both ways are the same.
- The three gradients use the old weights; the change is measured after all three layers moved.
- The change is exact, not the first-order guess, so it holds the small products of two or three updates too.

> **Note:** To first order the change is $-g \cdot (r_v \|h_2\|^{2} + r_U \|v\|^{2} \|h_1\|^{2} + r_W \|U^\top v\|^{2} \|x\|^{2})$. Here $r_v$, $r_U$ and $r_W$ are the rates of the three layers. With plain weights the first two terms grow like $n$; muP's scales make each of them stay about the same size.

## Coming Up With The Solution

### Example 1: a step that goes too far

Width 1, $d = 1$, $n_0 = 1$, $\eta = 0.1$, $x = 1$, $y = 0$, raw numbers $W = 2$, $U = 3$, $v = -1$. Then $h_1 = 2$, $h_2 = 6$, $f = -6$, $g = -6$. The gradients are −36 for $v$, 12 for $U$ and 18 for $W$, so $v = 2.6$, $U = 1.8$, $W = 0.2$ and the new $f$ is 0.936: a change of 6.936. The first-order guess 0.1 · 6 · (36 + 4 + 9) = 29.4 is far off.

**Why this example?** It shows that a big step is not its first-order guess, so the exact forward pass after the step is needed.

### Brute force

Lists and loops: about $n^{2}$ steps for the hidden layer, fine even at $n = 256$, but it hides the outer products.

### Optimal

Read the table into three weights and three rates. Forward: $h_1 = W x$, $h_2 = U h_1$, $f = v^\top h_2$, $g = f - y$. Gradients: $g \cdot h_2$, $g \cdot v \cdot h_1^\top$, $g \cdot (U^\top v) \cdot x^\top$. Move each layer by its own rate, then run the forward pass again and subtract f.

## Writing The Solution

Read the input, call `one_step`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^2 + nd) and the extra space is O(n^2 + nd).

Common mistake: Moving the output layer first and using the new v for the other gradients. A step uses one point of the loss surface.

**muP keeps one step's effect on the output the same size as the width grows, so the rate found on a small model still fits.**
