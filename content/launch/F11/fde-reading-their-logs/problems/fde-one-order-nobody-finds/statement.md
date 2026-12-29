Find every log line that belongs to one client's order, although each system gives the order its own number.

A stock broker's client asks what became of his order `AM-17`. The broker finds that reference only in the first lines:

`09:15:02.114 gateway ref=AM-17 order=8841 session=S3 msg=order accepted`
`09:15:02.160 risk order=8841 rule=12 msg=checked`
`09:15:02.300 link order=8841 exch=50077 msg=sent to exchange`
`09:15:02.900 link exch=50077 msg=refused by exchange`

A line has the time, the system, some fields `name=value` without spaces inside, and last `msg=` with free text up to the end, perhaps empty. One space separates the parts before it.

**Write `follow_order(lines, ref)`.** Only `ref`, `order` and `exch` are IDs. Other fields, like `session`, are shared by many orders. IDs in the free text do not count.

1. An `order` number belongs to the reference if some line has both this `ref` and this `order`. There may be several.
2. An `exch` number belongs if some line has both it and an `order` number that belongs.
3. A line belongs if its `ref`, `order` or `exch` does.
4. The line that ties two IDs together can stand **after** other lines with the new ID.
5. One client's `order` and another's `exch` can be the same number; they have nothing to do with each other.

**Return** `{"lines": [...], "system": ..., "last": ...}`: the numbers of the lines that belong (the file's first line is 1), and the system and free text of the last of them. If none belongs, `lines` is empty and the other two are `None`.
