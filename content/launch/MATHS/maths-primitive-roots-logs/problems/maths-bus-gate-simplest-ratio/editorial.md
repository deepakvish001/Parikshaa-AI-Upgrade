## Problem

**Find the fraction with the smallest denominator that is at least `a/b` and below `c/d`, and its depth in the Stern-Brocot tree.**

```text
Input      Output
5          1 3 2
1 3 1 2    1 2 1
2 5 3 4    1 1 0
1 1 2 1    7 10 5
7 10 5 7   3 1 2
9 4 7 2
```

The first range is from 1/3 to 1/2. Denominators 1 and 2 give nothing inside, and 3 gives 1/3, which is two moves below the root.

## Understand The Problem

- `a/b` is allowed, `c/d` is not.
- The root `1/1` needs 0 moves.
- The ends need not be in lowest terms.

> **Note:** The answer can be a billion moves deep, so the tree cannot be walked one move at a time.

## Coming Up With The Solution

### Example 1: a narrow range above one half

Take the range from 4/7 up to 3/5. The root 1/1 is too big, so go left to 1/2. That is below 4/7, so go right to 2/3. It is too big, so go left to 3/5. It equals the upper end, so go left again to 4/7, which is allowed. The answer is `4 7` after 4 moves.

**Why this example?** It shows both ends at once, 3/5 is refused and 4/7 is taken.

### Brute force

Try `q` = 1, 2, 3 and so on until a numerator fits. A narrow range needs `q` near 10^9.

### Optimal

All fractions lying between the two bounds of a tree node have a numerator and a denominator at least as large as the mediant's. So the first mediant inside the range is the simplest. While the mediant is too small, many moves to the right follow each other. The largest `k` with `(lp + k·rp)/(lq + k·rq) < a/b` comes from one division, and left runs are the same with `≥ c/d`. Add `k` to the move count. The runs behave like Euclid's algorithm, so there are very few.

## Writing The Solution

Read the input, call `gateRatio`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-bus-gate-simplest-ratio-run]]

The time complexity is O(t · log max) and the extra space is O(1).

Common mistake: comparing with floating point numbers. Fractions this close become equal, so compare by cross multiplying.

**Descend the tree in runs, not in steps.**
