Every night the builder's sales system sends the portal what changed about each buyer. On the first morning 300 buyers had no phone number any more, and a budget of `0` had come back as last year's. The two teams sat down and agreed what each kind of "nothing" means.

**Write `apply_update(ours, update)`.** Both are dicts of one buyer: our record, and the fields in the builder's update. For every field:

- it is **not in `update`**: the builder says nothing about it. Keep ours.
- its value is `None`: the builder erased it on purpose. Take the field out of our record.
- its value is a text that is empty or holds only spaces: somebody opened the box and left it blank. Do not touch our record. If our record has this field, put its name in `ask`, so that a person can call.
- every other value is a real value, also `0`, `False` and an empty list `[]`. Write it into our record as it is.

Return a dict with `record`, the new record; `changed`, the names of fields that were taken out, added, or got a different value; and `ask`. The order of the names does not matter: the program sorts them.
