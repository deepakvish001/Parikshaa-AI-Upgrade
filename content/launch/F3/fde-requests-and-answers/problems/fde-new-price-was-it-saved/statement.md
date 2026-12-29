Work out which record the screen must show after a change was sent to the builder's system.

Staff of a property portal press Save, the old price comes back, and they press Save again. But the first Save had worked.

**Write `after_save(flat, change, status, body)`.**

- `flat`: the record on the screen, a dict.
- `change`: only the fields that were edited.
- `status` and `body`: the builder's answer.

**Return the record the screen must show now:**

- `status` is `200`: `body` is JSON text with the whole record as the builder saved it. Show exactly that; the builder may have changed something.
- `status` is `204`: saved just as it was sent, and there is no body. Show `flat` with the fields of `change` written into it; add a field that `flat` did not have.
- any other `status`: not saved. Show `flat` as it was. This holds for `202` too: a manager still has to agree.

The program sends several changes one after another and prints the screen after each.
