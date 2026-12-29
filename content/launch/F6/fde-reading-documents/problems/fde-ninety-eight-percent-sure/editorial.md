## Problem

**Choose for each field, from checked answers, how sure the model must be, and list what people must still check.**

```text
Input
1
{"limit": 250, "least": 2, "history": [{"field": "tariff_code", "sure": 96, "right": false}, {"field": "tariff_code", "sure": 98, "right": false}, {"field": "tariff_code", "sure": 97, "right": false}, {"field": "invoice_no", "sure": 70, "right": true}, {"field": "invoice_no", "sure": 82, "right": true}], "papers": [{"id": "P-1", "fields": {"tariff_code": {"value": "8481.80", "sure": 99}, "invoice_no": {"value": "LX-20", "sure": 70}}}, {"id": "P-2", "fields": {"invoice_no": {"value": "LX-21", "sure": 69}, "port": {"value": "Mundra", "sure": 100}}}]}

Output
{"bars": {"invoice_no": 70, "tariff_code": null}, "check": {"P-1": ["tariff_code"], "P-2": ["invoice_no", "port"]}}
```

The model's 70 is worth more for invoice numbers than its 96 for tariff codes. A field without history is never let through.

## Understand The Problem

- The bar belongs to a field, not to the model.
- `least` protects against luck: one right answer proves nothing.
- An empty value is checked always, because the history is about values that were there.

> **Note:** A lower bar means less work for the clerks, that is why the lowest allowed one is taken. When the model or the prompt changes, the history begins anew.

## Coming Up With The Solution

### Example 1: a field with an early mistake

The entries are 99 wrong, 95 right, 90 right, 85 right, and the limit is 250. From 99 up all are wrong, from 95 up half, from 90 up a third, from 85 up a quarter. Only the last one is allowed, so the bar is 85.

**Why this example?** It shows that a bad start at the top does not end the search.

### Brute force

For each sure value count all entries at or above it again. With a thousand checked answers and many values this repeats the same counting over and over.

### Optimal

Sort the entries of a field from the highest sure down. Two counters, all and wrong, are enough. After the last entry of each sure value test both rules, and if they hold, note this value as the bar. The last one noted is the lowest.

## Writing The Solution

Read the input, call `plan_review`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(h log h + p) per case, h entries and p fields in the papers and the extra space is O(h).

Common mistake: Stopping at the first sure value that fails. The share of wrong ones is not steady on its way down.

**Trust is measured, field by field, from what people have checked.**
