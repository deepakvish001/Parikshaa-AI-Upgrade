## Problem

**Count words of length n over k instruments where p of them appear an even and q an odd number of times.**

```text
Input     Output
3 2 1 1   4
```

The first instrument takes 0 or 2 of the 3 beats and the second the rest, which makes 1 + 3 = 4 jingles.

## Understand The Problem

- Every beat has one instrument, so a jingle is a word of length `n`.
- Even includes zero; odd needs at least one beat.
- Free instruments have no condition at all.

> **Note:** n is huge, so no table over the beats is possible.

## Coming Up With The Solution

### Example 1: one even instrument, one free

Take n = 2, k = 2, p = 1 and q = 0. The formula is half of (2 to the power 2) plus half of 0 to the power 2, which is 2. These are the jingles 11 and 22.

**Why this example?** It shows how the two signs of one instrument cancel the odd words.

### Brute force

List all k^n words and check the parities. With n near 10^18 this cannot even be started.

### Optimal

When order matters, multiply exponential generating functions. A free instrument gives e^x, an even one (e^x + e^-x)/2, an odd one (e^x - e^-x)/2. In the product, choose j brackets that give e^-x. The exponent is then k - 2j, and n! times the coefficient of x^n is (k - 2j)^n. The sign and the number of ways add up to the coefficient of z^j in (1+z)^p (1-z)^q. Differentiating that product gives (j+1)c[j+1] = (p-q)c[j] - (p+q-j+1)c[j-1]. So all coefficients take linear time. Finally multiply by 2 to the power -(p+q).

## Writing The Solution

Read the input, call `countJingles`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:station-jingle-even-odd-instru-run]]

The time complexity is O((p + q) · log n) and the extra space is O(p + q).

Common mistake: reducing the exponent modulo 1000000006 when the base is zero. Zero to a positive power stays zero.

**Parity conditions on letters become signs in front of e^-x.**
