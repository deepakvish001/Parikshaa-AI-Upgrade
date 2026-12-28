## Problem

**Find the exact end of each photo's flow, sample with several jumps and fresh noise, and measure how much a cheap guess disagrees with itself along a line.**

```text
Input                 Output
1                     18.000000
1 1 2 1.0000 1.0000   20.520181
7.0000 2.0000         17.297297
10.0000
15.0000
26.0000
0.0000
0.0000
2.0000
```

The spread falls from 8 to 4, so the distance 16 from the mean becomes 8 and home is 18.

## Understand The Problem

- A home still carries the small level $\epsilon$; it is not fully clean.
- The guess is tested on the exact line, not on the points of the jumps.
- The two worst guesses need not be neighbours.

> **Note:** A true home map gives 0 for `worst`. Training a consistency model pushes exactly this number down.

## Coming Up With The Solution

### Example 1: one number, variance 9

Mean 0, start 10 at level 4. The spread is the root of 9 + 16, so 5. At level 0 it would be 3, and the point would arrive at 6. The average clean photo would be 10 · 9/25 = 3.6, much closer to the mean.

**Why this example?** It shows that the flow keeps a point's rank in the crowd, while the average does not.

### Brute force

Take a matrix square root for each level by iteration and move each photo alone.

### Optimal

The score is $-(S + \sigma^2 I)^{-1}(x - \mu)$. Along an eigenvector of $S$ with eigenvalue $\lambda$ the distance $y$ obeys $y' = \sigma y / (\lambda + \sigma^2)$, so $y$ is proportional to $\sqrt{\lambda + \sigma^2}$. One eigendecomposition gives every jump and every point of the line. Fresh noise has size $\sqrt{\sigma_i^2 - \epsilon^2}$.

## Writing The Solution

Read the input, call `jump_home`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(d^3 + n m d^2 + n m^2 d) and the extra space is O(n m d).

Common mistake: Jumping to the average clean photo. It is right only when nothing is left to choose.

**The flow scales the crowd; each point keeps its place in it.**
