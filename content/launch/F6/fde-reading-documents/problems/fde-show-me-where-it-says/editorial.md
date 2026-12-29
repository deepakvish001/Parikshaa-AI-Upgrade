## Problem

**Find each field's value on a page with columns and say exactly where it stands.**

```text
Input
1
{"labels": {"invoice_no": ["Invoice No", "Inv. No."], "date": ["Date"], "total": ["Total", "Amount Due"]}, "lines": ["Luma Lighting Co.", "INVOICE NO: LX-20   Date :   4 May 2026", "", "Goods         Amount Due", "40 lamps        1,240.00"]}

Output
{"date": {"end": 39, "line": 1, "start": 29, "value": "4 May 2026"}, "invoice_no": {"end": 17, "line": 1, "start": 12, "value": "LX-20"}, "total": {"end": 24, "line": 4, "start": 16, "value": "1,240.00"}}
```

The three values are found by the three rules: in the same cell, in the next cell, and one line lower by the columns.

## Understand The Problem

- A value comes from the same cell, from the next cell, or from the cell below. The colon decides which.
- The label cells of all fields matter, not only those of the field you look for.
- `start` and `end` count in the whole line, not in the cell.

> **Note:** A model is often asked for the fields and a quote. The same check then finds the quote in the text, and a quote that is not there sends the field to a person.

## Coming Up With The Solution

### Example 1: a row of three boxes

The line `Buyer   Port   Currency` stands above a line that has only `USD`, under the third label. By its columns it belongs to the currency. Buyer and port are empty.

**Why this example?** It shows why cells must not simply be counted: the first cell below is not the value of the first label.

### Brute force

For each field try every cell of the page as its label and work the three rules out again. It is right, but every line is cut into cells many times.

### Optimal

Cut all lines into cells once, with their columns. One helper says which field a cell labels and where the text after the colon begins. Walk over the cells from top to bottom, skip fields that are already found, and refuse a neighbour that is itself a label.

## Writing The Solution

Read the input, call `find_fields`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(c · f) per case, c cells and f labels and the extra space is O(c).

Common mistake: Trusting that the next thing on the line is the value. On real forms, empty boxes are common, and then a label is saved as an order number.

**A value without a place is a claim; a value with a place is something a person can check.**
