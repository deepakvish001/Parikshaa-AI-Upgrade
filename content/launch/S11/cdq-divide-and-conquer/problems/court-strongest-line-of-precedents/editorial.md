## Problem

**Choose judgments in date order with levels that never fall, to get the largest strength.**

```text
Input       Output
4           53
1 5 1 10
2 1 2 12
3 2 10 -7
1 9 1 8
```

Judgments 1 and 3 give 10 and −7 for themselves and 5 × 10 for the link, so 53.

## Understand The Problem

- A link uses the authority of the earlier and the length of the later judgment.
- A line may be a single judgment.
- Strengths pass 2^31, so use 64-bit integers.

> **Note:** The best earlier judgment depends on the length of the current one, so one stored maximum is not enough.

## Coming Up With The Solution

### Example 1: two candidates for one link

Candidate X has total 100 and authority 1. Candidate Y has total 40 and authority 9. For a length of 2 the links give 102 and 58, so X wins. For a length of 20 they give 120 and 220, so Y wins.

**Why this example?** The winner changes with the length, which is exactly how two straight lines cross.

### Brute force

Try every earlier judgment of a level not higher. With 34000 judgments this is about 580 million pairs, too slow.

### Optimal

`best[i] = w_i + max(0, max(best[j] + s_j × t_i))`, over `j < i` with `a_j ≤ a_i`. Each `j` is a line. Run divide and conquer on dates: finish the left half, sort both halves by level, and before serving a right judgment insert every left line whose level is not higher into a Li Chao tree. Inside the tree there is no condition left, only the highest line at `t_i`. Then finish the right half.

## Writing The Solution

Read the input, call `strongestLine`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:court-strongest-line-of-preced-run]]

The time complexity is O(n log² n) and the extra space is O(n).

Common mistake: continuing from the earlier line with the largest total. A weaker line with a higher authority can gain far more.

**Sorting turns a condition into an order of insertion, and then only the maximum of lines remains.**
