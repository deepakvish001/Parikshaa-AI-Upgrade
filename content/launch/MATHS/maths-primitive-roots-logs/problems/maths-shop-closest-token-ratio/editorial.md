## Problem

**Find the allowed fraction closest to p/q when both its top and bottom number have a limit.**

```text
Input           Output
1               19 6
355 113 20 50
```

For 355/113 with top at most 20, the fraction 22/7 is not allowed. The nearest allowed ones are 3/1 below and 19/6 above, and 19/6 is closer.

## Understand The Problem

- `A` limits the top number and `B` limits the bottom number.
- The answer is always one of two neighbours: the nearest allowed value below and the nearest above.
- A tie goes to the smaller value.

> **Note:** The famous method for a limit on the bottom number alone gives a wrong answer here.

## Coming Up With The Solution

### Example 1: a tight limit on the top

Take p/q = 5/2 with A = 4 and B = 4. Between 0/1 and 1/0 we get 1/1, then 2/1 is the lower side. The upper side becomes 3/1. The next fraction is 5/2, whose top is 5 and above 4, so we stop. 2/1 and 3/1 are equally close, so the answer is 2/1.

**Why this example?** The exact value exists but is not allowed, and the two neighbours tie.

### Brute force

Try every top from 1 to A with every bottom from 1 to B. That is up to 10^18 pairs, far too slow.

### Optimal

Keep a/b below p/q and c/d above it with bc - ad = 1. Any fraction strictly between them is (m a + n c)/(m b + n d) with m, n at least 1, so its top is at least a+c and its bottom at least b+d. When a+c or b+d passes a limit, nothing allowed lies between, so only the two neighbours can win. To be fast, move one side k times at once, where k is the largest value that keeps it on its side of p/q and inside both limits. The differences pb - qa and qc - pd shrink as in the Euclidean algorithm, so there are about 90 jumps at most.

## Writing The Solution

Read the input, call `bestPair`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-shop-closest-token-ratio-run]]

The time complexity is O(log(p + q)) a case and the extra space is O(1).

Common mistake: comparing the two distances in floating point, which calls very close values equal.

**Neighbours in the Stern-Brocot tree bound everything between them, in both numbers.**
