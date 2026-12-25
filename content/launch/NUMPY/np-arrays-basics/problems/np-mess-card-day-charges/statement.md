A mess card has one box for each of the `days` days of a month. Every box starts with the day's charge, `rate` rupees. A student hands in leave slips; each slip names one day (days are numbered from `1`), and that day costs `0`. The same day may be named by more than one slip.

**Write `mess_card(days, rate, leave)`.** `leave` is a one-dimensional `int64` array of day numbers, possibly empty. Return a new `int64` array of length `days`: the charge of day `1`, day `2`, and so on.

The program around your function prints the boxes and their total.
