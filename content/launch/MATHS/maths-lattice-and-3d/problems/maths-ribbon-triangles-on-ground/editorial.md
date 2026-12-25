## Problem

**Count the triples of pegs that are not on one line, modulo 10^9 + 7.**

```text
Input   Output
5 5     6768
```

A 5 by 5 ground has 36 pegs, so 7140 triples. 240 lie on rows or columns and 132 on slanted lines, leaving 6768.

## Understand The Problem

- Pegs are at all integer points from 0 to n and from 0 to m.
- Order inside a triple does not matter.
- n and m reach a million, so a loop over both is impossible.

> **Note:** The plain answer has about 36 digits, so work modulo 10^9 + 7.

## Coming Up With The Solution

### Example 1: a 3 by 2 ground

Take n = 3 and m = 2: 12 pegs, 220 triples. Rows of 4 pegs give 3·4 = 12, columns of 3 pegs give 4·1 = 4. Slanted: only the difference (2,2) has a middle peg, in 2 places, going up or down, so 2·2 = 4. The answer is 220 − 20 = 200.

**Why this example?** It shows each kind of bad triple once.

### Brute force

Test every triple with a cross product. There are about 10^35 of them.

### Optimal

Count all triples and subtract the bad ones. Rows give (m+1)·C(n+1,3) and columns give (n+1)·C(m+1,3). A slanted bad triple has two end pegs with difference (dx,dy), dx, dy > 0, or its mirror, and exactly gcd(dx,dy) − 1 choices for the middle peg. Since gcd = Σ φ(d) over d dividing it, gcd − 1 is the same sum over d ≥ 2. Swap the sums: for each d, dx = kd, so A(d) = Σ(n+1−kd) = s(n+1) − d·s(s+1)/2 with s = n//d, and B(d) the same for m. The slanted sum is Σ φ(d)·A(d)·B(d), doubled for the two directions. Sieve φ up to min(n,m).

## Writing The Solution

Read the input, call `countRibbons`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-ribbon-triangles-on-grou-run]]

The time complexity is O(min(n, m) + L log log L) with L = min(n, m) and the extra space is O(L).

Common mistake: forgetting the second diagonal direction, or overflow in C(pegs,3).

**A sum of gcd becomes a sum of φ.**
