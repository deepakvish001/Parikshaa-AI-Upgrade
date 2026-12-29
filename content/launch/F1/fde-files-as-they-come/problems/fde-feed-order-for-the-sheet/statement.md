A feed mill gives the dairy cooperative its orders as nested JSON. The accountant works in a sheet, and she wants **one row for each item**, with the order's own data repeated on every row, so that she can filter and add up. One order looks like this:

```
{"id": 71, "buyer": {"centre": "Rampur", "contact": {"name": "Asha"}},
 "tags": ["urgent", "cash"],
 "items": [{"sku": "CF", "bags": 4}, {"sku": "MM", "bags": 1, "tax": {"rate": 5}}]}
```

**Write `flatten(orders, each)`.** `orders` is a list of orders, `each` is the name of the list that makes the rows (here `items`), always at the top of an order. Return `(columns, rows)`.

- A field inside an object gets a column name joined with dots: `buyer.contact.name`. This goes on to any depth, inside the items too: `items.tax.rate`.
- Every element of the list `each` gives one row, in the order of the list. If that list is empty, `null` or not there at all, the order still gives **one** row, without any item columns. An order must never vanish from the sheet.
- Any other list holds only words. It becomes one cell, joined with `; `, here `urgent; cash`. An empty list becomes `""`.
- An empty object gives no column. All other values stay what they are: `0`, `false`, `""` and `null` too.
- `columns` holds every column name that comes up in **any** row, once, in alphabetical order as `sorted` gives it.
- `rows` is a list of lists, each as long as `columns`. A cell that a row does not have is `None`.
