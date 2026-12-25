## Problem

**Which loans still owe money after joining two files that use different names?**

```text
Input       Output
1           2
4 2         1 70 12
1 70 10 0   2 70 6
2 70 9 2
3 80 5 0
4 90 30 0
70 7 4
80 14 10
```

In sample 1 loans 1 and 2 are late on book 70 and owe 12 and 6. Loan 3 is in time and loan 4 has no rule.

## Understand The Problem

- The key is `book` on one side and `code` on the other.
- `days` and `fee` exist on both sides with different meanings.
- Early return gives no negative fine, and a loan paid in full is not listed.

> **Note:** read every clashing column by its suffix, and check which side is which.

## Coming Up With The Solution

### Example 1: one late loan

Take a loan kept 9 days with 3 rupees paid, and a rule with 5 free days at 2 rupees. After the merge, the columns are `days_loan` 9, `days_rule` 5, `fee_loan` 3 and `fee_rule` 2. Extra days are 4, the fine is 8, and 5 rupees are due.

**Why this example?** every one of the four clashing columns is used once.

### Brute force

For every loan search all rules for its book, compute the due amount and sort a list of tuples. It is right, but it repeats the search for each loan.

### Optimal

`merge` with `left_on="book"` and `right_on="code"` joins the files, and the inner join already drops books with no rule. The suffixes say where each `days` and `fee` came from. Clip the extra days at zero, multiply by the rate, take away what was paid, filter the positive rows, and sort with `ascending=[False, True]`.

## Writing The Solution

Read the input, call `fines_due`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n + m) and the extra space is O(n + m).

Common mistake: swapping the two suffixes, which silently computes with the free days as the days kept.

**Name the suffixes after the tables, and the formula reads like the rule.**
