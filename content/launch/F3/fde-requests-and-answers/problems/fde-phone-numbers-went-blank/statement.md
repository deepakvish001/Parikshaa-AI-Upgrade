Apply the builder's nightly update to our record of one buyer.

On the first morning hundreds of buyers had lost their phone number, and a budget of `0` had come back as last year's. The two teams then agreed what each kind of "nothing" means.

**Write `apply_update(ours, update)`.** Both are dicts of one buyer: our record, and the fields in the update. For every field:

- it is **not in `update`**: the builder says nothing about it. Keep ours.
- its value is `None`: the builder erased it on purpose. Take the field out of our record.
- its value is a text that is empty or only spaces: somebody left the box blank. Do not touch our record. If our record has this field, put its name in `ask`, so that a person can call.
- every other value is a real value, also `0`, `False` and an empty list `[]`. Write it into our record as it is.

**Return a dict** with:

- `record`: the new record;
- `changed`: the names of fields that were taken out, added, or got a different value;
- `ask`: the names from the third rule.

The order of the names does not matter: the program sorts them.
