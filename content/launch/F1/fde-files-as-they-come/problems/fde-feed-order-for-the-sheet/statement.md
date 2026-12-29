Turn nested JSON orders into a flat table with **one row for each item**, the order's own data repeated on every row.

A feed mill sends a dairy cooperative such orders, and the accountant works in a sheet:

```
{"id": 71, "buyer": {"centre": "Rampur", "contact": {"name": "Asha"}},
 "tags": ["urgent", "cash"],
 "items": [{"sku": "CF", "bags": 4}, {"sku": "MM", "bags": 1, "tax": {"rate": 5}}]}
```

**Write `flatten(orders, each)`.** `orders` is a list of orders. `each` names the list that makes the rows (here `items`), always at the top of an order.

- A field inside an object gets a column name joined with dots, to any depth, inside the items too: `buyer.contact.name`, `items.tax.rate`.
- Every element of the list `each` gives one row, in order. If that list is empty, `null` or not there, the order still gives **one** row, without any item columns.
- Any other list holds only words. It becomes one cell joined with `; `, here `urgent; cash`. An empty list becomes `""`.
- An empty object gives no column. All other values stay as they are: `0`, `false`, `""` and `null` too.

**Return `(columns, rows)`:**

- `columns`: every column name that comes up in **any** row, once, in the order `sorted` gives.
- `rows`: a list of lists, each as long as `columns`. A cell that a row does not have is `None`.
