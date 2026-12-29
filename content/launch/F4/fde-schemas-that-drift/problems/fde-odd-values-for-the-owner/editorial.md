## Problem

**For each column, count the cells that do not fit the agreed type and keep up to three different examples.**

```text
Input
1
{"types": {"net wt": "decimal", "size": "whole"}, "rows": [{"net wt": "4.350", "size": "12"}, {"net wt": "4.35g", "size": null}, {"net wt": "3,900", "size": "free"}]}

Output
[["net wt", 3, 2, ["4.35g", "3,900"]], ["size", 2, 1, ["free"]]]
```

`net wt` comes first with two odd cells of three. `size` has only two filled cells, because `null` is blank, and one of them is odd.

## Understand The Problem

- Blank and odd are two different things: a blank may be allowed, an odd cell never is.
- The examples are the customer's own text, so that she can find it in her sheet.
- The worst column stands first, because that call is made first.

> **Note:** Three examples are enough to see a pattern: `4.35g`, `3.9 gm` and `12g` say at once that the workshop writes the unit.

## Coming Up With The Solution

### Example 1: a workshop that sends anklets

The column `size` has the cells `9`, `10 inch`, a blank, `10 inch` and `free`. Four are filled and three are odd. The examples are `10 inch` and `free`, because the second `10 inch` adds nothing.

**Why this example?** It shows the three numbers that people mix up: cells, filled cells and different texts.

### Brute force

For each column collect every odd cell in a list, then count the list and remove what repeats. It is right, but it keeps thousands of cells to show three.

### Optimal

Walk over the rows once. For each column keep two counts and a list of at most three examples. A strict pattern says what fits, and for dates the calendar has the last word. At the end leave out clean columns and sort.

## Writing The Solution

Read the input, call `odd_values`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(c · r) per case and the extra space is O(c).

Common mistake: Trusting `int(text)` and `float(text)`. Python takes `1_000`, `1e3` and `nan` without a word, and a weight of `nan` then spoils every total.

**Say how many, show a few different ones, and let your own rule decide what fits.**
