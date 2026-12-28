## Problem

**For each limit decide between the plain photo and strips, count the bytes, and say how large the error per pixel is.**

```text
Input       Output
1           0 0 3.227486
3 4 1 1 4   1 8 1.443376
6 8 0 0     1 8 1.443376
0 0 3 4     -1 12 0.000000
0 0 0 0
7 8 11 12
```

One strip needs 8 bytes. Limits 8 and 11 both give one strip, because a second would need 16, and 12 bytes are enough for the plain photo.

## Understand The Problem

- A strip holds $1 + m + n$ numbers.
- The picture is exact after at most $\min(m, n)$ strips.
- All errors of one photo come from one list of singular values.

> **Note:** Strips pay only when $k$ is well under $m n / (1 + m + n)$. For 250 x 240 pixels at one byte for every number this is about 122 strips.

## Coming Up With The Solution

### Example 1: a small photo with three strengths

Let a 6 x 8 photo have the singular values 90, 12 and 5. A strip has 1 + 6 + 8 = 15 numbers, the plain photo 48. Two strips cost 30. What is left is $5^2 = 25$, so the error per pixel is √(25 / 48) = 0.7217.

**Why this example?** Two strips save 18 of 48 numbers here, for an error under one grey step.

### Brute force

Build the picture for every limit and compare all pixels. With 60000 pixels and 20000 limits that is 1.2 billion steps, even before the strips are added up.

### Optimal

The best strips are the strongest singular layers. Layers are at right angles, so the squares of their strengths simply add up. The squared error of $k$ strips is $s_{k+1}^2 + s_{k+2}^2 + \dots$. Add the squares once from the end. Then each limit needs one division for $k$ and one look-up.

## Writing The Solution

Read the input, call `strip_report`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m · n · min(m, n) + q) and the extra space is O(m · n + q).

Common mistake: Forgetting the strength in the count, or filling the limit with strips that change nothing.

**The bytes come from counting, the error from the strengths you did not send.**
