## Problem

**Cut the lines of a fixed width file into fields, by the positions in the bank's paper.**

```text
Input
1
{"layout": [["account", 2, 9, "text"], ["name", 10, 19, "text"], ["amount", 20, 28, "paise"], ["status", 29, 30, "text"]], "text": "H20261114 SOUTH BRANCH\nD41770012ASHA DEVI 00125000 OK\nD51200344BHOLA     00098050 NO\nT0002\n"}

Output
[{"account": "41770012", "amount": 125000, "name": "ASHA DEVI", "status": "OK"}, {"account": "51200344", "amount": 98050, "name": "BHOLA", "status": "NO"}]
```

Both payout lines are cut at the same places. Characters 2 to 9 are the account, 10 to 19 the name, 20 to 28 the amount in paise, 29 and 30 the status. Head and tail are left out.

## Understand The Problem

- The place decides what a character means, not the spaces between the words.
- An account number is a name made of digits. You never count with it.
- A blank amount is not 0: the bank said nothing.

> **Note:** The tail often holds the number of payouts. Compare it with the length of your list before anyone uses the file.

## Coming Up With The Solution

### Example 1: a layout with one short field

The layout has `code` at 2 to 4 and `sum` at 5 to 8. The line is `D007015-`. The slice from 1 to 4 is `007`, a text, so it stays. The slice from 4 to 8 is `015-`, so the value is -15.

**Why this example?** It has zeros in both fields, and they matter in only one of them.

### Brute force

Fill each line up to its full width, number its characters, and pick those of every field one by one. This follows the paper word for word, and it does by hand what a slice does.

### Optimal

Skip lines that do not begin with `D`. For each field take `line[first - 1:last]` and trim it. For `paise`, a blank gives `None`, a minus at the end gives a negative number, and `int` takes care of the zeros.

## Writing The Solution

Read the input, call `read_answer`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per file and the extra space is O(n).

Common mistake: Splitting the line at spaces. It works for `ASHA`, and `ASHA DEVI` then moves every later field by one place.

**In a fixed width file, trust the positions and nothing else.**
