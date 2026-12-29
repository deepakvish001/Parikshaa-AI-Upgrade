## Problem

**Turn nested orders into a table with one row for each item and one column for each path.**

```text
Input
1
{"each": "items", "orders": [{"id": 71, "buyer": {"centre": "Rampur"}, "tags": ["urgent", "cash"], "items": [{"sku": "CF", "bags": 4}, {"sku": "MM", "bags": 1}]}]}

Output
{"columns": ["buyer.centre", "id", "items.bags", "items.sku", "tags"], "rows": [["Rampur", 71, 4, "CF", "urgent; cash"], ["Rampur", 71, 1, "MM", "urgent; cash"]]}
```

The order has two items, so there are two rows. `buyer.centre`, `id` and `tags` come from the order and are the same on both. `items.sku` and `items.bags` come from the item.

## Understand The Problem

- A row stands for an item, or for an order that has none.
- The columns belong to the whole sheet, so they are known only at the end.
- `None` means that this row has no such field, or that the mill sent `null`.

> **Note:** The order's own numbers are repeated. If the accountant adds up a column such as `total`, she counts it once for every item. Say so when you hand the sheet over.

## Coming Up With The Solution

### Example 1: two small orders

Order 1 is `{"id": 1}`. Order 2 has `id` 2 and the items `{"n": 5}` and `{"n": 0}`. The row dicts are `{id: 1}`, `{id: 2, items.n: 5}` and `{id: 2, items.n: 0}`. The columns are `id` and `items.n`, and the first row gets `None` in the second one.

**Why this example?** It has an order without items, a column that comes late, and a 0 that must stay.

### Brute force

Find all paths first and then look each cell up from the top of its order. It is right, but the same objects are walked again for every column.

### Optimal

Write one function that puts a value into a row dict: an object calls it again with a longer name, a list becomes one cell, everything else is stored. Use it on the order without its items. For each item, or for one empty item, copy that dict and put the item in. At the end sort the names from all rows and read every row with `get`.

## Writing The Solution

Read the input, call `flatten`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r · c) and the extra space is O(r · c).

Common mistake: Taking the header from the first row. It works until an order brings a field that the first one did not have, and then a whole column is missing and nobody is told.

**Build all rows first, then decide the columns.**
