## Problem

**Count the stretches of at least L overs whose total is divisible by k.**

```text
Input         Output
6 5 2         5
4 1 5 3 2 7
```

The five liked spells come from pairs of equal prefix remainders that are at least 2 overs apart. The single over with 5 runs is left out.

## Understand The Problem

- A spell of overs `i+1` to `j` has total `P[j] - P[i]`.
- It is divisible by `k` exactly when `P[i]` and `P[j]` leave the same remainder.
- The length rule means `i ≤ j - L`.

> **Note:** The number of spells can reach about 5 billion, so it needs a 64-bit number.

## Coming Up With The Solution

### Example 1: four short overs

Take runs 1, 2, 3, 3 with k = 3 and L = 2. Prefix remainders are 0, 1, 0, 0, 0. Pairs of equal remainders at least 2 apart are (0,2), (0,3), (0,4) and (2,4). The answer is 4.

**Why this example?** It shows that neighbouring equal remainders are skipped because their spell is only one over long.

### Brute force

Try every first over and every last over. For 100000 overs that is about 5 billion spells.

### Optimal

Store every prefix remainder. Walk the end `j` from `L` to `n`. Before counting, add the remainder of prefix `j - L` to a count table, so the table holds only starts that are far enough. Then add the count of `pre[j]` to the answer.

## Writing The Solution

Read the input, call `evenSpells`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cricket-spells-runs-shared-equ-run]]

The time complexity is O(n + k) and the extra space is O(n + k).

Common mistake: adding prefix `j` to the table right away. That also counts spells shorter than `L`.

**A length rule just delays when a start enters the table.**
