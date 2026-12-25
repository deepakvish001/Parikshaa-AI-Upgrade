## Problem

**Count the groupings of calves `1..n` into `k` sheds where tags closer than `d` are apart.**

```text
Input   Output
4 3 2   3
```

Three pairs can share a shed, and exactly one of them must, so the answer is 3.

## Understand The Problem

- Only the grouping matters, the sheds have no names.
- The rule blocks calf `i` from the sheds of the `d - 1` calves just before it.
- If `n < d`, all calves must be alone.

> **Note:** `S(N, K)`, the Stirling number of the second kind, is the number of ways to split N different things into K non-empty unlabeled groups. It obeys `S(N, K) = K·S(N-1, K) + S(N-1, K-1)`.

## Coming Up With The Solution

### Example 1: neighbours kept apart

Take 5 calves, 3 sheds, d = 2. Each new calf may join any shed except the one of the calf just before it, or open a new shed. The formula gives S(4, 2) = 7 ways.

**Why this example?** It shows how the rule lowers both numbers by one.

### Brute force

Place the calves one by one into an allowed shed and count. It grows like the Bell numbers and stops near 12 calves.

### Optimal

The first d-1 calves are all near each other, so each gets its own shed. When calf i ≥ d arrives, the d-1 calves before it are pairwise near, so they are in d-1 different sheds. If j sheds exist, it can join j-d+1 of them or open a new one. With J = j-d+1 and I = i-d+1 this is exactly the Stirling recurrence, so the answer is `S(n-d+1, k-d+1)`. Count the ways with labeled groups, remove those with an empty group by inclusion-exclusion, and divide by K!: `S(N,K) = Σ (-1)^i (K-i)^N / (i! (K-i)!)`. Fast powers make it O(K log N).

## Writing The Solution

Read the input, call `countSheds`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-farm-calves-apart-in-she-run]]

The time complexity is O(k log n) and the extra space is O(k).

Common mistake: building the whole table, which is far too big here, or forgetting the case `n < d`.

**A local "keep apart" rule often just shifts a famous number.**
