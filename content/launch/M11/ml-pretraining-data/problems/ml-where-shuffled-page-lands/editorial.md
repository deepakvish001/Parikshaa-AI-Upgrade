## Problem

**For one page of a stream mixed by a buffer, find the chance it lands at a place at most p and its expected place, without walking the steps.**

```text
Input   Output
2       0.500000000 0.937500000
5 2 4   0.500000000 1.875000000
0 0     0.875000000 1.875000000
2 1     1.000000000 3.500000000
2 3     0.250000000 1.500000000
4 4     1.000000000 1.500000000
4 9 2
1 0
3 3
```

In case 1 page 2 enters when page 0 or 1 leaves at step 0, so it can be chosen from step 1 on, with chance 1/2 each time: places 1, 2, 3 have chances 1/2, 1/4, 1/8.

## Understand The Problem

- The first possible step is $e = \max(0, i - B + 1)$.
- There are $S = \max(0, n - B)$ steps before the end and $D = \min(n, B)$ last places.
- $\rho = (1 - 1/B)^{S - e}$ is the chance to survive to the end.

> **Note:** Pages read early stay early on average: a buffer of B moves a page only about B places, which is why a small buffer shuffles badly.

## Coming Up With The Solution

### Example 1: three pages, two slots

n = 3, B = 2, page 0. One step before the end, so $\rho = 1/2$, $D = 2$. Place 0 with chance 1/2; otherwise it is in the last two places, 1 and 2, each 1/4. Mean: 0.5 · 0 + 0.25 · 1 + 0.25 · 2 = 0.75, and the formula gives (0 + 1) · 0.5 + 0.5 · (0 + 0.5) = 0.75.

**Why this example?** It checks both parts of the mix on a case small enough to list.

### Brute force

Listing every choice of slots grows like $B^{n-B}$; even n = 30 is out of reach, and n here is $10^{15}$.

### Optimal

Each step every slot is equally likely, so after its first possible step the page leaves with chance $1/B$ whatever came before: the place is $e$ plus a geometric wait, cut off at $S$. Then the chance of a place at most p is $1 - r^{p - e + 1}$ before the end and $1 - \rho + \rho (p - S + 1)/D$ after, with $r = 1 - 1/B$. Summing the geometric part gives the short mean $(e + B - 1)(1 - \rho) + \rho (e + (D - 1)/2)$. Work out $r^k$ as $\exp(k \cdot \text{log1p}(-1/B))$ and $1 - r^k$ with `expm1`.

## Writing The Solution

Read the input, call `where_it_lands`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: Writing `(1 - 1/B) ** k`. For $B = 10^{13}$ the number `1 - 1/B` is already rounded, and the power multiplies that error by k.

**A shuffle buffer is a geometric wait followed by a fair draw at the end.**
