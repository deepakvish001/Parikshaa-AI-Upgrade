**In the first `T` minutes, find during how many minutes the patient gets no medicine.** Answer for each of the `q` patients.

- A full bag holds `v` ml and gives `r` ml every minute. The last minute of a bag may give less than `r` ml, but it still counts as a minute with medicine.
- A full bag is put on at time `0`.
- The nurse looks only at the end of minutes `c`, `2c`, `3c` and so on. If the bag is empty then, a new full bag goes on at once. If some medicine is left, nothing is done.

Write the function `dryMinutes(v, r, c, T)` (in Python and C: `dry_minutes`) that returns this count for one patient.
