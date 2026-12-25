## Problem

**Put exactly k members in finance so that the weaker committee is as strong as possible.**

```text
Input   Output
4 2     9
5 1
4 2
1 6
2 5
```

Members 1 and 2 give finance 9, members 3 and 4 give rules 11, so the weaker has 9.

## Understand The Problem

- Each member counts in one committee only.
- A member has a different number for each committee.
- With an empty committee the answer is 0.

> **Note:** The numbers are up to 10^9, so no table over sums is possible.

## Coming Up With The Solution

### Example 1: two members

With members (8, 2) and (3, 7) and k = 1, sending the first to finance gives 8 and 7, so 7. The other way gives 3 and 2, so 2. The answer is 7.

**Why this example?** It shows that the best split balances the two sums.

### Brute force

Try all sets of k members. For 34 members and k = 17 there are over 2.3 billion sets.

### Optimal

Split the members into two halves and list all 2^17 choices of each. For a first choice with sums (x, y), a second choice (X, Y) gives finance x + X and rules y + Y. Finance is smaller when X - Y ≤ y - x. So sort the second choices of the needed size by X - Y: left of the split take the largest X, right of it the largest Y. Prefix and suffix maxima and one binary search do it.

## Writing The Solution

Read the input, call `weakerCommittee`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-committees-exact-split-wea-run]]

The time complexity is O(2^(n/2) · n) and the extra space is O(2^(n/2)).

Common mistake: handling only the case where finance is the smaller committee.

**When the answer is a min of two sums, sort by their difference to decide which one is the min.**
