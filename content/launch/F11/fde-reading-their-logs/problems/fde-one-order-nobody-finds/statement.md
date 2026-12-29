A client of a stock broker sent an order from his phone, reference `AM-17`. He says that nobody at the broker can tell him what became of it. The app's team finds `AM-17` only in the first lines. After that the trail ends, because **each system gives the order its own number**:

`09:15:02.114 gateway ref=AM-17 order=8841 session=S3 msg=order accepted`
`09:15:02.160 risk order=8841 rule=12 msg=checked`
`09:15:02.300 link order=8841 exch=50077 msg=sent to exchange`
`09:15:02.900 link exch=50077 msg=refused by exchange`

A line is: the time, the name of the system, some fields `name=value` without spaces inside, and at the end `msg=` with free text up to the end of the line. Every line has a `msg`, but its text can be empty. The parts before it are separated by one space.

Three fields are IDs: `ref`, `order` and `exch`. All other fields, like `session`, are shared by many orders and do not help. IDs in the free text do not count either.

**Write `follow_order(lines, ref)`.** What belongs to the client's reference?

- An `order` number belongs to it if some line has both this `ref` and this `order`. There may be several: the app sends again, and the gateway gives a new number.
- An `exch` number belongs to it if some line has both this `exch` and an `order` number that belongs.
- A line belongs to it if its `ref`, its `order` or its `exch` does.

The systems write into the file with small delays. So the line that ties two IDs together can stand **after** other lines with the new ID. The same number can be the `order` of one client and the `exch` of another; these have nothing to do with each other.

Return `{"lines": [...], "system": ..., "last": ...}`: the numbers of the lines that belong (the first line of the file is 1), and the system and the free text of the last of them. If no line belongs, `lines` is empty and the other two are `None`.
