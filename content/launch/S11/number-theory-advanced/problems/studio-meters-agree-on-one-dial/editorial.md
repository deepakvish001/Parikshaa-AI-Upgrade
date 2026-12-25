## Problem

**Find the smallest x below a prime p with x^k[i] equal to v[i] for every meter, or -1.**

```text
Input   Output
13 2    2
4 3
6 12
```

From `x^4 = 3` and `x^6 = 12` we get `x^2 = 12 / 3 = 4`. Its roots modulo 13 are 2 and 11, so the answer is 2.

## Understand The Problem

- The dial is a number from 1 to p - 1, so it is never 0.
- Every such x satisfies `x^(p-1) = 1`.
- The readings may contradict each other, and then the answer is -1.

> **Note:** Because `p` is prime, there is a primitive root: its powers give every dial setting once.

## Coming Up With The Solution

### Example 1: two meters modulo 11

Take `p = 11`, `x^3 = 9` and `x^5 = 1`. Starting with `x^10 = 1`, Euclid merges `x^3 = 9` into `x^1 = c`: the step `x^10 / (x^3)^3` gives `x = 1 / 9^3 = 4`. Then `x^5 = 4^5 = 1` agrees, so the answer is 4.

**Why this example?** It shows that two exponents can already fix the dial completely.

### Brute force

Test every setting. With p near 10^9 this is far too slow.

### Optimal

If `x^a = s` and `x^b = t`, then `x^(a - q·b) = s / t^q`. Running Euclid on the pair of exponents leaves `x^g = c` and a leftover `x^0 = r`, which needs `r = 1`. Do this for all meters, starting from `g = p - 1`. Now `g` divides `p - 1` and there are exactly `g` roots. If `g ≥ √(p - 1)`, roots are common, so testing 1, 2, 3, ... ends soon. Otherwise take a primitive root `h`, find `e` with `(h^g)^e = c` by baby-step giant-step, and list `h^e · (h^((p-1)/g))^i` for `i < g`. Both ways cost about √p.

## Writing The Solution

Read the input, call `smallestDial`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:studio-meters-agree-on-one-dia-run]]

The time complexity is O(n log² p + √p log p) and the extra space is O(√p).

Common mistake: choosing only one of the two searches. Each is fine on half of the inputs and far too slow on the other half.

**When two searches get slow in opposite cases, pick by the size of the case.**
