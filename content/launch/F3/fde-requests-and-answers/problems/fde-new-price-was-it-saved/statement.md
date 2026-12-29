Staff of a property portal edit a flat on their screen, and the portal sends the change to the builder's sales system. They complain: "I press Save, the old price comes back, so I press Save again." The builder's log shows that the first Save had worked.

**Write `after_save(flat, change, status, body)`.** `flat` is the record on the screen, a dict. `change` holds only the fields that were edited. Return the record the screen must show now:

- `status` is `200`: `body` is JSON text with the whole record as the builder saved it. Show exactly that. The builder may have rounded a price or dropped a field.
- `status` is `204`: saved just as it was sent, and there is no body. Show `flat` with the fields of `change` written into it; a field that `flat` did not have is added.
- any other `status`: not saved. Show `flat` as it was. This holds for `202` too: a manager still has to agree.

The program around your function sends several changes one after another and prints the screen after each.
