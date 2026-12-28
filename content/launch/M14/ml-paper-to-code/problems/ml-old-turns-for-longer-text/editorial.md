## Problem

**Give an attention layer with turned pairs new speeds and a score factor for a longer text, and compute its outputs.**

```text
Input               Output
1                   1.57079633
2 2 1 8 16 10 1 2   1.06931472 0.34501067
0 1                 0.00000000
1 0                 0.53951320
1 0
1 0
1 0
0
1
```

The pair keeps 27 percent of its old speed, so its wave gets 1.57 times longer though the text is 2 times longer.

## Understand The Problem

- The ramp is linear in the number of turns $r_j$, not in the pair number $j$.
- Speeds are blended; the wavelength is only what gets reported.
- For $N \le L$ the layer is unchanged.

> **Note:** Much released code draws the ramp over the pair number and rounds its two ends. That gives other speeds than the formula here, so follow the section.

## Coming Up With The Solution

### Example 1: a stretch of 4

Let a pair have speed 1 and $\gamma = 0.5$. The new speed is 0.5 / 4 + 0.5 = 0.625, so the wave is 1.6 times longer. Blending wavelengths would say 2.5.

**Why this example?** The two answers are far apart, so the test shows at once which quantity was blended.

### Brute force

Turn both vectors again for every pair of tokens and add up the products. This is $n^2 d$ steps in a slow loop.

### Optimal

Put the speeds in one array. The outer product of positions and speeds is the table of angles; its cosines and sines turn the even and odd columns together. Multiply the turned queries by the turned keys and by $c^2 / \sqrt{d}$. Set later tokens to minus infinity, take away the row's maximum, then use `exp` and divide by the row sum.

## Writing The Solution

Read the input, call `attend`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^2 d) and the extra space is O(n^2).

Common mistake: Scaling the score by $c$ only once. The factor sits on the query and on the key, so the score gets its square.

**Keep the fast hands of the clock, slow the slow ones, and sharpen the scores a little.**
