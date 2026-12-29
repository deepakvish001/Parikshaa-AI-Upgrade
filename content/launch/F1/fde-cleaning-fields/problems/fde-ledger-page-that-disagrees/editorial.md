## Problem

**Read money in all its writings, and name exactly the rows where the page was added up wrongly.**

```text
Input
1
{"opening": "₹1,200.00 Dr", "rows": [{"amount": "Rs.1,25,000.50", "balance": "126,200.50"}, {"amount": "(200.50)", "balance": "1,26,000 Dr"}, {"amount": "26,000 Cr", "balance": "₹ 1,00,100.00"}]}

Output
{"moved": 9880000, "wrong": [3]}
```

The first two balances fit. The third is 100 rupees too high, and only that row is named.

## Understand The Problem

- Commas, `₹`, `Rs.` and `/-` carry no value.
- Three marks say minus, and one of them is enough.
- A wrong row does not make the next one wrong.

> **Note:** In India `Cr` can also mean crore, as in `1.2 Cr`. On a ledger page it is credit. Ask once, on the first day, for each file.

## Coming Up With The Solution

### Example 1: opening `50`, then `(20) Cr` printed `70`, then `Rs.5/-` printed `75`

The first amount is minus 20, so the balance should be 30. The page says 70: row 1 is wrong. The second row starts from 70, and 70 plus 5 is 75, so it is right. `moved` is minus 15 rupees, or -1500 paise.

**Why this example?** It has a double minus, the ending `/-`, and a right row after a wrong one.

### Brute force

Take the signs off one by one, let exact decimals read the rest, list all balances and look at each neighbouring pair.

### Optimal

Remove `/-` first, then ask for a minus sign once with `or`. Search the number from its first digit, so the dot of `Rs.` cannot enter it, and fill the paise to two digits. One walk with the last printed balance does the check.

## Writing The Solution

Read the input, call `check_page`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r · c) per page, r rows of c letters and the extra space is O(1) besides the answer.

Common mistake: Turning the sign for each mark. `(450.00) Cr` then becomes plus 450, and the page is wrong by 900.

**Ask whether a number is minus, not how often.**
