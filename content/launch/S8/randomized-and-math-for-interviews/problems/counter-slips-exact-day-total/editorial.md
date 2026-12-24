## Problem

**Add amounts that are far too long for any number type, without losing a paisa.**

```text
Input    Output
3        1025.25
48.75
6.50
970.00
```

The three bills are 4875, 650 and 97000 paise. They add to 102525 paise, printed as 1025.25.

## Understand The Problem

- Every amount has exactly two digits after the dot, so removing the dot gives paise.
- A single amount may have up to 100000 characters.
- A total of zero is printed as `0.00`.

> **Note:** Decimal numbers of the machine round the value, and 64-bit numbers overflow. Digits must be handled by hand or with a big number type.

## Coming Up With The Solution

### Example 1: carry across columns

Take 9.90 and 0.15, that is 990 and 015 paise. Column 0: 0 + 5 = 5. Column 1: 9 + 1 = 10, write 0 carry 1. Column 2: 9 + 0 + 1 = 10, write 0 carry 1. Then write the last 1. The total is 10.05.

**Why this example?** The carry runs two places and adds a new digit, which is where hand written code usually slips.

### Brute force

Convert each amount into a big whole number and add. It is correct, but converting and adding very long numbers again and again costs the square of the length, and many languages have no such type at all.

### Optimal

Keep one counter for every digit place. Read each amount from the right and add its digits to the counters. A counter never passes 9 times 50000, so it fits easily. At the end walk from the right: write `value % 10`, carry `value // 10`, and continue while a carry is left. Remove extra zeros in front, keeping three digits, and put the dot back.

## Writing The Solution

Read the input, call `dayTotal`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:counter-slips-exact-day-total-run]]

The time complexity is O(total length) and the extra space is O(longest amount).

Common mistake: updating the whole total after every bill. With one very long bill and thousands of short ones this is billions of steps.

**Add by columns first and carry once at the end.**
