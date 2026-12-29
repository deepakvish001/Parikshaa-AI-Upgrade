## Problem

**Decide for every cell whether it is a gap or a fact, with the help of its column's kind.**

```text
Input
2
{"kinds": {"name": "text", "doctor": "text", "stock": "count", "mrp": "amount"}, "row": {"name": " Meena Joshi ", "doctor": "NA", "stock": 12, "mrp": 0}}
{"kinds": {"street": "text", "strips": "count", "bill": "amount"}, "row": {"street": "-", "strips": "Nil", "bill": "45.50"}}

Output
{"doctor": null, "mrp": null, "name": "Meena Joshi", "stock": 12}
{"bill": "45.50", "street": null, "strips": 0}
```

`NA`, the price `0` and the dash are gaps. `Nil` strips is a count, the number `0`.

## Understand The Problem

- Some marks are gaps everywhere: empty text, dashes, `NA`, `null`.
- `nil` and `none` have three outcomes, one of them the patient's own answer.
- Zero is a gap only in an `amount` column.

> **Note:** Ask the customer for the kind of each column on the first day. It is a short list and it prevents calls like the one in the story.

## Coming Up With The Solution

### Example 1: a page where the word `nil` is written in every column

The doctor `nil` becomes `None`, the stock `nil` becomes `0`, the bill `nil` becomes `None`, and the allergy `nil` becomes `none`.

**Why this example?** One word gives three results, so no single list of missing marks can be right for the whole file.

### Brute force

Build a table with one entry for each pair of kind and mark, and look every cell up. It is long, but a pharmacist can read and correct it.

### Optimal

Walk over `kinds`. Strip the text and keep a small copy for comparing. First test the marks that are gaps everywhere, then `nil` and `none` by kind, then zero in an amount. What is left is a real value.

## Writing The Solution

Read the input, call `clean_row`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(c) per row and the extra space is O(c).

Common mistake: Writing `value or None`. It is short, and it turns every counted zero into "nobody counted".

**Missing is a property of a value in its column, not of the value alone.**
