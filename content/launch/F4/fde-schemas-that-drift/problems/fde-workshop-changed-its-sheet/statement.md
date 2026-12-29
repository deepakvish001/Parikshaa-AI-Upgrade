A jewellery maker gets a product sheet from each of its forty workshops every evening. Last month one workshop changed its columns and told nobody. For two days the stock page showed ring sizes as weights. The owner now wants a short note about every sheet **before** it is loaded.

**Write `compare_columns(before, now)`.** Both are lists of columns in the order of the sheet, each a dict with `name` and `type`. `before` is the last sheet that loaded well, `now` is today's.

People type the headings by hand. So first tidy every name: small letters, no spaces at the ends, and one space where there are several. `" Net  Wt"` and `"net wt"` are the same column. Use the tidy names in your answer.

Return a dict with four lists:

- `new`: names in `now` that are not in `before`, in today's order.
- `lost`: names in `before` that are not in `now`, in the old order.
- `changed`: `[name, old type, new type]` for each column that is in both with another type, in the old order.
- `twice`: names that stand more than once in `now`, each written once, in the order in which they first appear.

A column that only moved to another place is no change. The type `empty` means that the column had a heading but no values that day. It tells nothing about the type, so a change from or to `empty` is not reported. When a name stands twice in `now`, its first column counts.
