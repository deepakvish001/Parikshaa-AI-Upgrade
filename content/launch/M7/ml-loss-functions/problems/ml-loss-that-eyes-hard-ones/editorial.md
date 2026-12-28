## Problem

**Find a yes-or-no loss that turns down the easy frames, together with its slope for every logit.**

```text
Input         Output
1             0.17328680
2 2.00 0.25   -0.07457170 0.22371510
0.000 0.000
1 0
```

Both frames are at chance 0.5. The falling baton has the factor 0.25 and the empty frame 0.75, so the second slope is three times the first, with the other sign.

## Understand The Problem

- $r$ is the chance of the true answer, whichever it is.
- `share` belongs to the falling batons, `1 - share` to the rest.
- The divisor counts only frames with a falling baton, and is never 0.

> **Note:** With 1000 easy frames at 0.95 and 20 hard ones at 0.1, the plain loss is about half easy frames. With power 2 they make less than one percent.

## Coming Up With The Solution

### Example 1: one frame, power 1

Let z = 0, y = 1, focus 1, share 0.5. The cost is 0.5 · 0.5 · 0.6931 = 0.1733. The slope is -0.5 · 0.5 · (0.5 + 1 · 0.5 · 0.6931) = -0.2116.

**Why this example?** Without the second term it would be -0.125, a mistake that no picture of the loss shows.

### Brute force

Take frame by frame in plain Python, with a separate branch for each truth. It works, but 40,000 frames a step make training crawl.

### Optimal

Let $m$ be the logit, turned so that up means right. Then $-\log r = \log(1 + \exp(-m))$ and $-\log(1 - r) = \log(1 + \exp(m))$, and `logaddexp` gives both without overflow. The factor is an `exp` of `focus` times the second log. The product rule gives the slope for $m$: minus the factor times $(1 - r) + g \cdot r \cdot (-\log r)$. Multiply by the side to come back to $z$.

## Writing The Solution

Read the input, call `hard_first_loss`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Differentiating the power as $g (1 - r)^{g-1}$ and dividing by $1 - r$ later. For a very sure frame that is 0 over 0.

**Turn the easy ones down, and remember that the knob moves with the logit.**
