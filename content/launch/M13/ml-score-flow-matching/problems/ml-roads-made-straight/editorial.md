## Problem

**Measure how much the straight roads cross and how long they are, before and after the pairs are remade by driving with the average speed.**

```text
Input          Output
1              1.666667 11.000000 0.000000 9.000000
1 2 1 0.0000
0.0000
3.0000
1.0000
1.0000
0.0000
```

The unexplained part of the speed is 1, 2, 1 at the three times, so Simpson gives 10/6; the repaired pairs differ by exactly 3, so nothing crosses.

## Understand The Problem

- $S_{01}$ has rows for the start; its transpose has rows for the end.
- The new covariances come from the drive itself, not from $S_{11}$.
- Grain adds to the end only, and only to its own covariance.

> **Note:** The means enter only the cost. The driver moves the mean at the constant speed $m_1 - m_0$.

## Coming Up With The Solution

### Example 1: one dimension, unrelated ends

Start variance 1, end variance 4. At time 0 the place is the start: speed and place have covariance -1, so 5 - 1 = 4 is left. At time 1 their covariance is 4 and 5 - 16/4 = 1 is left.

**Why this example?** At each end of the road one half of the pair is known, and the other half's variance is left.

### Brute force

Put start and end in one long vector and remove the known place by elimination at each time, then drive each basis start alone.

### Optimal

Let $C$ be the covariance of the place and $B$ that of speed with place. The mean speed is $m_1 - m_0 + B C^{-1}(x - m)$, with $m$ the mean place, and the miss is the trace of the speed's covariance minus $B C^{-1} B^\top$. The drive becomes a matrix $P$ with $P' = B C^{-1} P$, $P(0) = I$. The new covariances are $S_{00} P^\top$ and $P S_{00} P^\top + qI$. Measure again.

## Writing The Solution

Read the input, call `roads_before_after`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((M + K) d^3) and the extra space is O(M d^2).

Common mistake: Mixing up $S_{01}$ and its transpose. In one dimension nobody notices.

**When the start fixes the end, the straight road is the right road.**
