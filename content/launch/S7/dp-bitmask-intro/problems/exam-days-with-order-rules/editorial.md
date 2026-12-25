## Problem

**Place one paper on each day, obey the order rules, and get the largest total score.**

```text
Input   Output
3 1     16
5 1 1
9 8 2
6 6 3
1 2
```

Paper 1 must come before paper 2. The order 1, 2, 3 scores 5 + 8 + 3 = 16, more than the other two valid orders.

## Understand The Problem

- Line `p` of the scores belongs to paper `p`, one number for each day.
- A rule `a b` means paper `a` gets an earlier day than paper `b`.
- If the rules form a circle, the answer is `-1`.

> **Note:** The day of the next paper is the number of papers already held.

## Coming Up With The Solution

### Example 1: one rule that changes the best choice

Take 2 papers with scores 2 and 7 for paper 1, and 8 and 1 for paper 2. With no rule, paper 2 first gives 8 + 7 = 15. With the rule "1 before 2" the only order gives 2 + 1 = 3.

**Why this example?** It shows how much a single rule can change the answer, so a plain matching of papers to days is not enough.

### Brute force

Try every order and check all rules. Seventeen papers have about 355 trillion orders.

### Optimal

Let `dp[mask]` be the best score when the papers of `mask` fill the first days. A paper `p` can be next if it is not in `mask` and all of `before[p]` is in `mask`. Its day is `popcount(mask)`. Sets that break a rule are never reached, so if the full set stays unreached, print `-1`.

## Writing The Solution

Read the input, call `bestTimetable`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:exam-days-with-order-rules-run]]

The time complexity is O(2^n · n + m) and the extra space is O(2^n).

Common mistake: taking the best allowed paper for each day. That can leave another paper only a very bad day.

**An order rule becomes one bit test on the set of items already placed.**
