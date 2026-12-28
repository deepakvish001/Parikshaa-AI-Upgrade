## Problem

**Turn each score into its chance and into the logarithms of the chance and of its opposite, for scores of any size.**

```text
Input                Output
2                    0.500000000 0.880797078 0.119202922
3                    -0.693147181 -0.126928011 -2.126928011
0.000 2.000 -2.000   -0.693147181 -2.126928011 -0.126928011
1                    0.006692851
-5.000               -5.006715348
                     -0.006715348
```

Score 2 gives 1 / (1 + 0.135335) = 0.880797. Its logarithm is -0.126928, and the logarithm of the rest, 0.119203, is -2.126928.

## Understand The Problem

- The chances may be rounded to 0 or 1 in the output, but their logarithms are never infinite.
- $1 - p$ for the score $z$ is the same as $p$ for the score $-z$.
- The two logarithms of one seed always differ by exactly $z$.

> **Note:** A float holds numbers up to about $10^{308}$. The power $e^{710}$ is already too big, and near 1 a float cannot show a gap smaller than about $10^{-16}$.

## Coming Up With The Solution

### Example 1: a very sure seed

Take $z = 40$. The power $e^{-40}$ is about 0.000000000000000004. Added to 1 it disappears, so the computer stores $p = 1$ and $1 - p = 0$. The logarithm of 0 is minus infinity. The true value of $\log(1 - p)$ is -40.

**Why this example?** The formula looks harmless at 40, no overflow happens, and the answer is still lost.

### Brute force

Going seed by seed and choosing the form by the sign of the score is right and takes 20,000 steps. In NumPy the same choice is made for the whole array at once.

### Optimal

Put $p$ into the logarithm first: $\log(p) = -\log(1 + e^{-z})$. That is minus the log of a sum of two exponentials, $e^0$ and $e^{-z}$. `np.logaddexp` takes the larger one out of the bracket, so what is left is a power of at most 0. The same call with $z$ gives $\log(1 - p)$. The chance is the exponential of the first answer, which can only fade to 0.

## Writing The Solution

Read the input, call `seed_chances`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Pushing the chance away from 0 by a tiny number. The infinity goes away, but every score below about -34.5 then gets the same wrong logarithm.

**Do the algebra inside the logarithm, then compute.**
