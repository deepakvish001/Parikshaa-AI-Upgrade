Compare the columns of today's sheet with those of the last good sheet.

A workshop of a jewellery maker changed its columns and told nobody, so ring sizes were shown as weights. The owner wants a note about every sheet **before** it is loaded.

**Write `compare_columns(before, now)`.** Both are lists of columns in the order of the sheet, each a dict with `name` and `type`. `before` is the last good sheet, `now` is today's.

First tidy every name: small letters, no spaces at the ends, one space where there are several. `" Net  Wt"` and `"net wt"` are the same column. Use the tidy names in your answer.

**Return a dict** with four lists:

- `new`: names in `now` but not in `before`, in today's order.
- `lost`: names in `before` but not in `now`, in the old order.
- `changed`: `[name, old type, new type]` for columns in both with another type, in the old order.
- `twice`: names that stand more than once in `now`, each once, in the order they first appear.

A column that only moved is no change. The type `empty` means a heading without values, so do not report a change from or to `empty`. When a name stands twice in `now`, its first column counts.
