## Problem

**Find the cut that lowers the total cost of the leaves the most, or say that no cut is worth it.**

```text
Input         Output
2             15.833333 0 2.500000 2.333333 -2.333333
4 2 1 0.5 1   0.000000 -1 0.000000 -0.333333 -0.333333
-4 -3 2 5
1 1 1 1
1 7
2 7
3 1
4 7
2 1 1 3 0.5
2 -1
1 1
10
20
```

With sums -7 and 7 each side saves 49/6, and the uncut leaf saves nothing because its slopes cancel. One more leaf costs 0.5, so 98/6 - 0.5 = 15.833333.

## Understand The Problem

- `lam` pulls every leaf number towards 0; it acts in the uncut leaf too.
- `gamma` is paid once more after a cut: two leaves instead of one.
- `min_h` looks at the sum of bends, not at the number of loans.

> **Note:** For the squared loss every bend is 1, and the sum of bends is just the number of rows.

## Coming Up With The Solution

### Example 1: four loans in a row

Slopes 3, 1, -2, -2, bends 1, lambda 0, gamma 1. After one loan: half of (9 + 3) - 1 = 5. After two: half of (8 + 8) - 1 = 7. After three: half of (4/3 + 4) - 1 = 1.67. The cut after two wins.

**Why this example?** The gain rises and then falls, so stopping early would miss it.

### Brute force

For each of up to 100,000 cuts, add up all loans again: 500 million steps with 5,000 loans and 20 features.

### Optimal

The cost is a parabola, lowest at `w = -G / (H + lam)`, where it is `gamma - G^2 / (2 (H + lam))`. So only G and H matter. Sort each column, take running sums of g and h, and get the right side from the totals. Put minus infinity at places that are not allowed, then take the first place within `1e-9` of the largest gain, feature by feature.

## Writing The Solution

Read the input, call `best_cut`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(d n log n) and the extra space is O(n d).

Common mistake: Taking `gamma` off twice. The old leaf's price is no longer paid, so only one is new.

**Solve the small parabola once on paper, and every cut becomes four sums.**
