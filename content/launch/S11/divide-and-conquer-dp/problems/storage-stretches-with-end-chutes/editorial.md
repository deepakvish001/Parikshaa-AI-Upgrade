## Problem

**Split the bins into `k` sections, each drained through one end, with the least pushing.**

```text
Input       Output
5 2         4
9 1 1 1 9
```

Cutting after bin 2 puts both heavy bins on a chute, one on a left end and one on a right end, for a total of 4.

## Understand The Problem

- A chute sits on the first or the last bin of its section.
- Moving `w[i]` quintals by `d` bins costs `w[i] * d`.
- Every section has at least one bin.

> **Note:** Different sections may choose different sides.

## Coming Up With The Solution

### Example 1: a heavy bin at the far end

Take bins 2, 3, 10 as one section. A left chute costs 3 plus 20, which is 23. A right chute costs 4 plus 3, which is 7. So the right end wins.

**Why this example?** One heavy bin decides the side, and adding more bins can flip that choice.

### Brute force

For every layer and end, grow the last section and keep both costs. This is about 160 million steps at the largest size.

### Optimal

With prefix sums of `w` and of `i * w`, each side of a section costs O(1). The smaller of the two does not keep the best cut moving one way, because a section may flip its side. But look at one side alone. A left chute cost, and also a right chute cost, is a sum where each new bin adds more to a longer section than to a shorter one. So each of them has a monotone best cut. The minimum over cuts of the smaller side equals the smaller of the two separate minimums. So fill the layer twice and keep the smaller value.

## Writing The Solution

Read the input, call `leastMoving`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:storage-stretches-with-end-chu-run]]

The time complexity is O(k · n log n) and the extra space is O(n).

Common mistake: Running one divide and conquer on the minimum of the two costs. It passes small examples and fails on others.

**A minimum of two well behaved costs is two easy problems, not one.**
