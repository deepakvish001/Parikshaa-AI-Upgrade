## Problem

**Find the natural log of the ink's density at places on a cloth that has gone through several invertible layers.**

```text
Input       Output
1           -3.644730
1 2 2
affine
2 0
0 0.5
1 0
leaky 0.5
3 -0.5
```

The point goes back to (1, -2), whose log density is -4.337877. The one bent coordinate was squeezed to half, which adds 0.693147.

## Understand The Problem

- `X` holds finished places, so the layers are undone from the last to the first.
- The log-determinant belongs to the forward layer, therefore it is subtracted.
- A leaky layer has a different log-determinant for each row.

> **Note:** The ink itself is never lost. Density is ink per unit of room, so only the change in room matters.

## Coming Up With The Solution

### Example 1: one stretched thread

In one dimension let x = 4z + 1 and look at x = 3. Then z = 0.5, and the Gaussian log density is -0.918939 - 0.125 = -1.043939. The thread became 4 times longer, so subtract log 4 = 1.386294. The answer is -2.430233.

**Why this example?** With one number you can see the direction: a longer thread must carry thinner ink.

### Brute force

Handle every point alone and eliminate the same matrix again for each one. With 1500 points, 20 layers and 40 numbers this repeats a costly step 30,000 times.

### Optimal

Keep the whole batch in one array. Go through the reversed layers. For a matrix, subtract `b`, solve once with all rows as right sides, and add its log absolute determinant to the room. For a leaky layer, divide the negative entries by `s` and add log s for each. For a permutation, put each column back. At the end subtract the room from the Gaussian log density.

## Writing The Solution

Read the input, call `log_density`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(L d^3 + n L d^2) and the extra space is O(n d).

Common mistake: Computing the determinant and then its log. A 40 by 40 matrix with tiny entries has a determinant that a float rounds to 0.

**Go back for the place, and pay for the room that the way forward made.**
