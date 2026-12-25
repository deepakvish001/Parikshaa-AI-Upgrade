## Problem

**For each section, find the largest number of poles that one transformer inside it can feed.**

```text
Input       Output
5 4         3
3 1 4 2 1   3
1 5         2
2 5         1
4 5
5 5
```

Section 1 to 5 gives 3, because pole 1 and pole 3 can both feed 3 poles inside it.

## Understand The Problem

- From pole `i` there are `r - i + 1` poles left in the section.
- A transformer feeds the smaller of that number and `a[i]`.

> **Note:** The strongest transformer is not always the best one, because it may stand close to the end.

## Coming Up With The Solution

### Example 1: a strong transformer near the end

Take 3, 0, 0, 0, 9. Pole 1 feeds 3 poles. Pole 5 has power 9 but feeds only itself. The answer is 3.

**Why this example?** It shows why the plain maximum of a is not enough.

### Brute force

Try every transformer of the section. With 40000 queries on long sections this is 1.6 billion steps.

### Optimal

Fix a number `k`. A transformer feeds at least `k` poles when `a[i] >= k` and it stands at `r - k + 1` or earlier. So `k` is possible when the maximum of `a` on `l..r-k+1` is at least `k`. If `k` is possible, so is every smaller number, so binary search on `k`. A sparse table gives each maximum in O(1).

## Writing The Solution

Read the input, call `mostPoles`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:most-poles-one-transformer-pow-run]]

The time complexity is O((n + q) log n) and the extra space is O(n log n).

Common mistake: taking the maximum of `a` over the whole section and cutting it to the section length.

**When a value depends on the distance to the end, guess the answer and shrink the range.**
