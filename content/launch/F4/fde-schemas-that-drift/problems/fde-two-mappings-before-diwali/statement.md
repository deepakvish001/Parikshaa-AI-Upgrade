It is one week before Diwali. The jewellery maker's staff have edited the mapping of their biggest workshop: nine rules look different now. Nobody dares to switch it on. You do not argue about the rules. You run both versions over yesterday's rows and show **what would come out differently**.

**Write `compare_mappings(old, new, rows)`.** A mapping is a dict from our field to a rule. `run(mapping, row)` is given: it returns a dict from every field of the mapping to its value, which is a text, a whole number or `null`. Row numbers start at 1.

A value of `null` or `""` is **no value**. Two results are the same when both are no value, or when they are equal; the text `"12"` and the number `12` are not equal, and the number `0` is a value. For a field that is in both mappings, a row whose results are not the same is one of:

- `lost`: the old version gives a value and the new one does not;
- `gained`: only the new version gives a value;
- `other`: both give a value, but not the same one.

Return a dict:

- `added` and `gone`: fields only in `new`, and only in `old`, in alphabetical order;
- `harmless`: fields in both whose rule was edited but whose results are the same in every row, in alphabetical order;
- `changed`: for every other field with at least one different row a dict with `field`, the counts `lost`, `gained` and `other`, and an example: `row`, `before` and `after`. The example is the first row that **lost** its value; if none did, the first row that differs. Its two values are written as `run` gave them.

Sort `changed` by most `lost`, then by most different rows in all, then by the field's name.
