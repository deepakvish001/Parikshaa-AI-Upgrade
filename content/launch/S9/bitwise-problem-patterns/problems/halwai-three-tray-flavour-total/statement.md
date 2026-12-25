For Diwali, a halwai sells a combo box with three sweets: one from tray `A`, one from tray `B` and one from tray `C`. Each tray holds `n` sweets. Every sweet has a **flavour number**, and bit `k` of that number is 1 when the sweet has flavour `k`.

The first two sweets mix their flavours, so together they give `a | b`. The third sweet is a syrup test: only the flavours that it also has stay. So the score of a box is `(a | b) & c`.

**Add up the score over all `n × n × n` possible boxes and give the total modulo `1000000007`.** Two sweets with the same flavour number are still different sweets.

Write the function `flavourTotal(n, a, b, c)` (in Python and C: `flavour_total`) that returns this remainder.
