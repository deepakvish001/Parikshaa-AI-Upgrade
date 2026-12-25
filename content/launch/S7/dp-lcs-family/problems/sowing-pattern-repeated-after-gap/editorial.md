## Problem

**Find the longest pattern done twice, where each step of the second time is at least g weeks after its partner.**

```text
Input   Output
ababa   3
2
```

The diary is ababa and g is 2. Weeks 1, 2, 3 read aba, and weeks 3, 4, 5 read aba too. Each partner is exactly 2 weeks later, so the answer is 3.

## Understand The Problem

- Both times are picked from the same diary, in increasing order.
- The rule is about partners only: the t-th week of each time.
- Week 3 may be the last step of the first time and the first step of the second.

> **Note:** The two times may overlap, so cutting the diary into two halves is wrong.

## Coming Up With The Solution

### Example 1: a gap that removes a match

Take `ffgfg` with g = 3. The letter f is at weeks 1, 2 and 4, and g at weeks 3 and 5. Week 1 can pair with week 4. No f after that is far enough for week 2. Week 3 and week 5 are only 2 apart. So the answer is 1.

**Why this example?** It shows that equal letters are not enough, their distance also counts.

### Brute force

Try every set of weeks for the first time and place the partners greedily. The number of sets doubles with each week.

### Optimal

Think of two copies of the diary. A table cell holds the longest pattern using the first `i` weeks for the first time and the first `j` weeks for the second. If week `i` and week `j` have the same letter and `j - i ≥ g`, take the diagonal value plus 1. Otherwise take the better of the cell above and the cell on the left. Two rows are enough.

## Writing The Solution

Read the input, call `longestRepeat`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:sowing-pattern-repeated-after-run]]

The time complexity is O(n²) and the extra space is O(n).

Common mistake: checking only `i != j`, which is the rule when there is no gap.

**Comparing a string with itself needs a rule on which places may pair.**
