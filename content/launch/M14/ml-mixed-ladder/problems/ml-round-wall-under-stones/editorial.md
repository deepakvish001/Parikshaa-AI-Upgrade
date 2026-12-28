## Problem

**Choose the circle that most stones support and fit a better circle to those stones.**

```text
Input        Output
1            10.000000 10.000000 5.000000 5
6 2 0.1 10
15 10
10 15
5 10
10 5
13 14
11 11
0 1 5
0 1 2
```

Five stones are 5 away from (10, 10), so the second triple wins. A perfect circle of stones is returned as it is.

## Understand The Problem

- A stone inside the wall is no supporter: only the edge counts.
- Only a strictly larger count replaces the best circle, so the first triple wins a tie.
- The count that is returned belongs to the best circle, not to the fitted one.

> **Note:** Three clean stones are rare when most stones are thrown. That is why many triples are tried and the stones vote.

## Coming Up With The Solution

### Example 1: three stones

Stones (0, 0), (6, 0), (0, 8). With the first as origin, $12 a = 36$ and $16 b = 64$, so the centre is (3, 4) and the radius 5. A stone at (3, 10) is 6 away and supports it only when the slack is at least 1.

**Why this example?** It shows that with one stone as the origin the squares of the unknowns are gone.

### Brute force

One loop over triples with one over stones inside takes 200 · 20,000 = 4 million distances, about as many as a plain Python program can afford.

### Optimal

For each triple subtract its first stone; the numbers stay whole and small, so a zero product is exactly a straight line. Compare all distances with one array step. For the fit, put $q = r^2 - a^2 - b^2$; the sum becomes ordinary least squares in $a$, $b$, $q$. Move the stones to their average place first, solve, then move back.

## Writing The Solution

Read the input, call `find_wall`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m n) and the extra space is O(n).

Common mistake: Squaring raw map numbers. A place near 1,000,000 has a square near $10^{12}$, and the small differences that shape the circle get lost.

**Let the stones vote, fit only the voters, and move to the middle before squaring.**
