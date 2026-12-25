## Problem

**For each pair `(x, y)` count the ways to pick a line of `x` followed later by a line of `y`.**

```text
Input         Output
6 3           5
1 2 1 2 2 1   3
1 2           0
1 1
3 1
```

Line 1 of customer 1 has three lines of customer 2 after it, line 3 has two and line 6 none, giving 5.

## Understand The Problem

- The order matters: `(x, y)` and `(y, x)` are different questions.
- With `x = y` the answer is `k(k-1)/2` for `k` lines.
- A number with no lines gives 0.

> **Note:** All questions are known, and only different pairs ever need work.

## Coming Up With The Solution

### Example 1: a long list and a short one

Let `x` sit on lines 2, 5, 7, 9 and `y` on line 6. The shorter list is `y`. Before line 6 there are two lines of `x`, so the answer is 2 and one binary search was enough.

**Why this example?** It shows that the long list is never walked, only searched.

### Brute force

Read the whole register for every question: `40000 · 40000 = 1.6·10^9` steps.

### Optimal

Store the line numbers of each customer. Walk the shorter list of the two and binary search in the longer. Remember each answer. A question costs the shorter length. Call a customer busy if he has more than `s` lines; there are at most `n/s` of them. A pair with a quiet customer costs at most `s`, and pairs of two busy ones are few, so the total is near `n·sqrt(q)`, times a logarithm.

## Writing The Solution

Read the input, call `countBefore`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:register-pairs-one-before-othe-run]]

The time complexity is O(n · sqrt(q) · log n) and the extra space is O(n + q).

Common mistake: walking both lists, not remembering repeated questions, or storing `(x, y)` and `(y, x)` as one.

**When a cost depends on list sizes, walk the small one, remember the answers, and count how few big ones can exist.**
