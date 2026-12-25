## Problem

**Count the ways to share identical rotis when each person has a floor and a ceiling.**

```text
Input           Output
7 10 1          7
1 0 2 0 0 1 0
```

In sample 1, 6 rotis are extra and each person takes at most 1, so the people who take one are chosen: 7 ways.

## Understand The Problem

- The floors `l[i]` are fixed first; only the extra is free.
- The ceiling is the same width `c` for everybody.
- Rotis are alike, so only the amounts matter.

> **Note:** Stars and bars: to share `T` identical items among `n` people, write `T` stars and `n − 1` bars. That gives `C(T + n − 1, n − 1)` ways.

## Coming Up With The Solution

### Example 1: a small ceiling

Share 4 extra rotis among 3 people, at most 2 each. All shares: C(6,2) = 15. One chosen person with 3 or more: 3 · C(3,2) = 9. Two such people need 6, impossible. Answer 6.

**Why this example?** It shows the first subtraction and when the next term stops.

### Brute force

Fill a table person by person, trying every extra from 0 to c. For 100000 people this is hopeless.

### Optimal

Let `T = S − sum l`. If `T < 0` or `T > n·c`, the answer is 0. Otherwise the property "person i takes more than c" is removed by inclusion and exclusion: fixing `j` such people, give each `c+1` first and share the rest freely. A sharing with `m` people over the ceiling is counted `Σ (−1)^j C(m,j)` times, which is 1 for `m = 0` and 0 for `m ≥ 1`. So only the fair sharings remain.

## Writing The Solution

Read the input, call `rotiPlans`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-mess-rotis-same-spread-run]]

The time complexity is O(n + T) and the extra space is O(n + T).

Common mistake: subtracting only the case of one person over, which removes sharings with two people over twice.

**Bounds on both sides become a shift plus signs.**
