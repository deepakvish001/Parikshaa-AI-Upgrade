## Problem

**Find the largest team size that is accepted by at least that many students.**

```text
Input   Output
5       3
1 3
2 5
4 5
3 4
3 3
```

Size 3 has four willing students. Sizes 4 and 5 have only three and two, so the answer is 3.

## Understand The Problem

- A size `k` works when at least `k` ranges contain `k`.
- A team can never be larger than `n`.
- Extra willing students are simply not picked.

> **Note:** Sizes that work need not be next to each other: size 1 can fail while size 4 works.

## Coming Up With The Solution

### Example 1: a gap in the good sizes

Four students all have the range 4 to 4. Sizes 1, 2 and 3 are accepted by nobody. Size 4 is accepted by all four, so the answer is 4.

**Why this example?** It shows that stopping at the first bad size is wrong, and so is halving the search.

### Brute force

For every size, count the students who accept it. That is about 2.5 billion checks for 50000 students.

### Optimal

Only sizes 1 to `n` matter. For each range add 1 at `lo` and take 1 away at `min(hi, n) + 1`; skip ranges that start above `n`. A running sum from 1 to `n` then gives the willing count for every size, and the last size with `count ≥ k` is the answer.

## Writing The Solution

Read the input, call `biggestTeam`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:treasure-hunt-largest-willing-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: binary searching on the size, although a good size does not make smaller sizes good.

**Before you binary search, check that the property really is monotonic.**
