A mountain observatory has `n` domes, numbered `1` to `n`. At the start no two domes are joined. During one night, `q` events happen in order:

- `1 u v`: a cable is laid between domes `u` and `v`. There is no cable between them at this moment.
- `2 u v`: the cable between `u` and `v` is removed. It exists at this moment. The pair may be named in either order, and a cable may be laid again later.
- `3 u w`: dome `u` sends a picture of size `w`. **Every dome that is joined to `u` at this moment, directly or through other domes, receives it, and so does `u` itself.** A received picture stays for ever.

**For every dome, find the total size of the pictures it has received by the end of the night.**

Write the function `receivedTotals(n, events)` (in Python and C: `received_totals`) that returns the `n` totals.
