## Problem

**How do you split, trim and check one command line so that every wrong line gets the right code?**

```text
Input                    Output
3                        POST [Asha] 411001 750
<POST;Asha;411001;750>   HOLD 110001 7
<HOLD ; 110001 ; 07>     CANCEL 999999
<CANCEL;999999>          total 750
```

Each line has a known word, the right number of fields and good values, so none of them fails. Only the `POST` line adds grams to the total.

## Understand The Problem

- Empty fields count, so `CANCEL;` has two fields and fails on the pin.
- Only the first failing rule is reported.

> **Note:** a name may hold spaces inside; only the outer ones are dropped.

## Coming Up With The Solution

### Example 1: several mistakes at once

Take `HOLD; 12 ;x;`. The fields are `HOLD`, `12`, `x` and an empty one. The word is known, but `HOLD` needs three fields, so the code is 2. The bad pin is never looked at. Without the last `;` the count is right and the code is 4.

**Why this example?** the order of the checks decides which code wins.

### Brute force

Copy every field into its own string and check them afterwards. It is right, but needs room for any number of fields of any length.

### Optimal

Find each `;` with `strchr`, cut there, and trim the field in place. Count all fields but keep the first four. Compare the word with `strcmp`. Check the count, the name's length before copying it, the pin, and the number digit by digit, stopping its growth once it passes the limit so it cannot overflow.

## Writing The Solution

Read the input, call `parse_command`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(length) and the extra space is O(1).

Common mistake: using `strtok`, which hides empty fields, or `atoi`, which accepts `12kg`.

**Split, trim, count, check, and only then store.**
