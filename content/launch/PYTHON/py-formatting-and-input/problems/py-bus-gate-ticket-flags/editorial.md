## Problem

**How many riders have a ticket, what fine do the others pay, and what letter does each rider get?**

```text
Input   Output
3       1
1 0     70
0 0     OXX
0 1
```

One rider of the three has a ticket. The grown-up without one pays 50 and the child without one pays 20, so the fine is 70, and the letters are `OXX`.

## Understand The Problem

- Both flags are text, not numbers.
- The fine depends on two flags, and only riders without a ticket pay.
- The letters keep the order of the riders.

> **Note:** `bool("0")` is `True`, so a text flag cannot be tested directly.

## Coming Up With The Solution

### Example 1: two riders at the gate

Take the pairs `("0", "1")` and `("1", "1")`. For the first, `int("0") == 1` is `False`: the count stays 0, the child rate adds 20, and `"XO"[False]` is `X`. For the second, the test is `True`: the count becomes 1, no fine is added, and `"XO"[True]` is `O`.

**Why this example?** it shows a truth value used as a number twice, once in a sum and once as an index.

### Brute force

Write a table with the four possible pairs of texts and what each adds to the count, the fine and the letters. It is correct and fast enough, but it grows quickly: a third flag would need eight rows.

### Optimal

Convert each flag with `int` before testing it. A comparison such as `int(ticket) == 1` gives `True` or `False`, and Python treats these as 1 and 0. So `paid += has` counts the tickets without an `if`, and `"XO"[has]` picks the letter. For a rider without a ticket, `int(child)` decides between 20 and 50. Collect the letters in a list and join them once at the end.

## Writing The Solution

Read the input, call `gate_report`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: writing `bool(ticket)` or `if child:` on the text, which is true for `"0"` as well.

**Turn input text into the right type first, and remember that `True` counts as 1.**
