## Problem

**Choose the model size that reaches the target loss with the smallest training plus lifetime use cost.**

```text
Input                     Output
2                         4.602059991 4.602059991 9.982271233 1.000000000 0.000000000
1 100 0.5 100 0.5 2 0     4.246935270 5.213006867 10.721129186 0.328824525 0.702859526
1 100 0.5 100 0.5 2 1e6
```

With no use, the best size has $A N^{-\alpha} (\alpha + \beta) = \beta (L^{\star} - E)$: $100 / \sqrt{N} = 0.5$, so $N = 40000$ and $D = 40000$ too, and the cost is $6 \cdot 1.6 \cdot 10^{9} = 9.6 \cdot 10^{9}$.

## Understand The Problem

- The answer is unique: the cost has one lowest point in $\log N$.
- `share` is 1 exactly when $T = 0$.
- `extra` is never below 0; it says what ignoring the use would cost.

> **Note:** The proof. Put $u = \log N$, the natural logarithm, and $r(u) = K - A \exp(-\alpha u)$ with $K = L^{\star} - E$. Then the logarithm of the training cost is $\log 6 + u + (\log B - \log r) / \beta$. The first derivative of $r$ is $r_1 = \alpha A \exp(-\alpha u)$ and the second is $-\alpha r_1$, so the second derivative of $-\log r$ is $(\alpha r_1 r + r_1^{2}) / r^{2}$, which is positive. So the training cost is the exponential of a convex function, hence convex; $2T \exp(u)$ is convex; their sum is convex and strictly so. Its slope tends to $-\infty$ at the smallest allowed size and is at least 0 at the size where $\alpha A \exp(-\alpha u) = \beta r$, the best size when $T = 0$. One root lies between.

## Coming Up With The Solution

### Example 1: equal law, growing use

Law $1 + 100 / \sqrt{N} + 100 / \sqrt{D}$, target 2. With $T = 0$ the best $N$ is 40,000. With $T = 10^{6}$ the slope at $N = 40000$ has the sign of $2T > 0$, so the root moves left, towards the smallest size 10,000; the model gets smaller and the training share falls.

**Why this example?** It shows that only the use term moves the answer away from the closed form.

### Brute force

Golden-section search on the cost per case, a few hundred steps each; in Python over 10,000 cases that is several million calls, slow but fine to check.

### Optimal

Bracket $u$ between the logarithm of the smallest size, $(\log A - \log K) / \alpha$, and the answer for $T = 0$. Then halve 200 times by the sign of the slope, with arrays for all cases:

$$6D \left( 1 - \frac{\alpha A N^{-\alpha}}{\beta r} \right) + 2T$$

Then compute $D$, the cost, the share and the cost of the size for $T = 0$.

## Writing The Solution

Read the input, call `cheapest_for_life`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(t · 200) and the extra space is O(t).

Common mistake: Using $6N$ per served token. Serving only runs the forward pass, $2N$.

**A model that will be used a lot should be smaller and trained longer than the compute-optimal one.**
