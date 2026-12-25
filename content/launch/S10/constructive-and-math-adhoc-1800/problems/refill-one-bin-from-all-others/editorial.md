## Problem

**Turn the bins `a` into `b` with the fewest moves, where one bin takes 1 kilo from each other bin.**

```text
Input   Output
3       3
0 4 5   1 1 2
3 4 2
```

For `0 4 5` to `3 4 2` three moves are needed: bin 1, bin 1, bin 2.

## Understand The Problem

- A move lowers every bin by 1 and then adds `k` to the picked one.
- So the order of moves changes the path, never the end.
- A bin may never drop below 0.

> **Note:** The total weight is the same before and after every move.

## Coming Up With The Solution

### Example 1: three bins with one empty

Take a = 2 0 3 and b = 1 2 2. The changes are -1, 2, -1, all equal modulo 3. The smallest number of moves is 1: bin 2 is picked, and the bins become 1 2 2. If the target were reached only after picking another bin first, the empty bin 2 would make that move impossible.

**Why this example?** It shows that the end state is easy to check but the order still matters.

### Brute force

Search all fillings breadth first. The number of fillings explodes with the total weight.

### Optimal

With `x[i]` picks of bin `i` in `m` moves, `b[i] = a[i] - m + k·x[i]`. So all `a[i] - b[i]` equal `m` modulo `k`, and `m` is at least the largest `a[i] - b[i]`. Take the smallest such `m`. Pick number `t` of bin `i` must happen by move `a[i] + k·t + 1`, or the bin would go below 0. These are unit jobs with deadlines, so doing them in order of deadlines works whenever any order works. A larger `m` only adds jobs, so it never helps.

## Writing The Solution

Read the input, call `refillMoves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:refill-one-bin-from-all-others-run]]

The time complexity is O(k + m) and the extra space is O(k + m).

Common mistake: printing moves without checking that the bins stay non-negative.

**Count by remainders first, then order by deadlines.**
