## Problem

**Find the most valuable walk through six caves of six different kinds.**

```text
Input           Output
7 7             25
1 2 3 4 5 6 1
5 4 3 2 6 1 9
1 2
2 3
3 4
4 5
5 6
6 7
7 2
```

Caves 1 and 7 have the same kind and both lead to cave 2. Cave 7 is worth 9, cave 1 only 5. So the tour starts at 7 and collects 25.

## Understand The Problem

- Six different kinds also means six different caves.
- A tour may be walked from either end.
- `-1` is printed if no tour fits.

> **Note:** The order of the caves is given by tunnels, so you cannot simply take the best cave of each kind.

## Coming Up With The Solution

### Example 1: a rich cave on both sides

Let the middle tunnel join `u` and `v`. The best half at `u` ends in a cave of kind 5 worth 100, and the best half at `v` ends in kind 5 worth 90. Only one of them can stay, so the other side needs its next half.

**Why this example?** The best half of each side is not enough, and it shows what blocks it: a kind.

### Brute force

Walking all rows of six caves is hopeless when a cave has thousands of tunnels.

### Optimal

Write the tour as `b, a, u, v, c, d` with the middle tunnel `u-v`. For `b` only the kinds of `u, v, c, d` are forbidden besides that of `a`. So the best five neighbours of different kinds are enough for each `a`. For the half `(a, b)` at `u` only the kinds of `v, c, d` are forbidden. Go through the halves from best to worst. Suppose kind `x` is in four kept halves with four different partners. If a later half with `x` fits, three forbidden kinds cannot block all four partners, so a kept half fits and is at least as good. Skip the later one. So each kind is in at most four kept halves, three kinds block at most 12, and we stop at 13. For each tunnel compare at most 13 · 13 pairs.

## Writing The Solution

Read the input, call `bestTour`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:six-caves-six-rocks-run]]

The time complexity is O((n + m) log n), with a constant of about 13 · 13 checks for a tunnel and the extra space is O(n + m).

Common mistake: keeping the 13 best halves without the limit for a kind.

**Count what the other side can forbid, and a huge list becomes a handful.**
