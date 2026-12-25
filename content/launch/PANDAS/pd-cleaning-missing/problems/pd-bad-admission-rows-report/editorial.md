## Problem

**Which rows break which rules?**

```text
Input         Output
1             2:age 3:ward 4:fee
2
icu eye
4
30 icu 500
150 eye 200
8 ent 0
45 icu -5
```

In sample 1 row 1 is fine. Row 2 has age 150, row 3 has ward ent, which is not listed, and row 4 has the fee -5.

## Understand The Problem

- All columns arrive as text.
- A row can break more than one rule, and every broken column is named.
- A case with no wrong row prints OK.

> **Note:** An unreadable entry must count as wrong.

## Coming Up With The Solution

### Example 1: a row with two faults

Wards are icu. The row 200 icu free breaks age, because 200 is above 120, and fee, because free is not digits. It is reported as 1:age+fee.

**Why this example?** It shows that one row can carry two names in a fixed order.

### Brute force

Test each row with plain if statements. It is correct; with pandas each rule becomes one column of True and False.

### Optimal

Mark where each rule holds. For age, keep only entries made of digits, convert them and use between 0 and 120. For ward use isin. For fee use fullmatch on digits. Then walk the three masks together and join the names that failed.

## Writing The Solution

Read the input, call `bad_rows`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per case and the extra space is O(n).

Common mistake: Writing the age rule as below 0 or above 120 lets every unreadable entry pass, because comparisons with a missing value are False.

**Describe what is good, and call everything else bad.**
