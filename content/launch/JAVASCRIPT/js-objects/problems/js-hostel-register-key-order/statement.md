The hostel keeps a register of extra rotis. An entry is filed under a label: a room number such as `12`, or a word such as `guest`, or a code with a leading zero such as `007`.

- `add label x` adds `x` rotis to the label. A label that is not listed is listed with `x`.
- `del label` removes the label if it is listed. If it is added later, it counts as new.

**Write `readRegister(ops)`.** `ops` is an array such as `[["add", "12", 2], ["del", "guest"]]`. It returns an array of strings `label:total`, one for each listed label, in the order in which a JavaScript object lists its keys:

1. first the labels that are whole numbers written normally (`0`, `7`, `120`, but not `007`), from small to large,
2. then all other labels, in the order in which they were listed.

Adding to a listed label does not move it.
