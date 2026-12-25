## Problem

**How do you print amounts in paise as rupees with signs, commas and two decimals?**

```text
Input           Output
3               +2,500.50 2,500.50
250050 -100 0   -1.00 2,499.50
                +0.00 2,499.50
```

The first entry is `2,500.50` rupees, the second takes away `1.00`, and the zero entry is written `+0.00`.

## Understand The Problem

- The input is in paise, so divide by 100 before formatting.
- Only the change needs the forced `+`.

> **Note:** a comma groups the rupee part only, never the decimals.

## Coming Up With The Solution

### Example 1: one sale and one payment

Take entries `7500000` and `-25`. The first is `75000` rupees, written `+75,000.00`, and the balance is `75,000.00`. The second is `-0.25`, and the balance becomes `74,999.75`. The commas appear by themselves, and the minus sign comes without asking.

**Why this example?** one number needs a comma and one is smaller than a rupee, so both parts of the format are used.

### Brute force

Take rupees and paise apart with whole-number division, then cut the rupee digits into groups of three. It works, but negative numbers need care, because `-5 // 100` is `-1`.

### Optimal

The format after the colon does everything: `+` forces a sign, `,` groups the digits and `.2f` keeps two decimals. So the change uses `+,.2f` and the balance uses `,.2f`. The amounts here are small enough for a float to show every paisa correctly.

## Writing The Solution

Read the input, call `account_line`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(1).

Common mistake: adding the `+` by hand only for positive values, which loses the sign of a zero change.

**Sign, comma, precision: `+,.2f`.**
