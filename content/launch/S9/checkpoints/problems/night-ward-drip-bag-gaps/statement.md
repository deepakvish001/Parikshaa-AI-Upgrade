A patient is on a drip. A full bag holds `v` ml and gives `r` ml every minute. The last minute of a bag may give less than `r` ml, but it still counts as a minute with medicine.

A full bag is put on at time `0`. The nurse looks in only at the end of minutes `c`, `2c`, `3c` and so on. If the bag is empty when she looks, she puts on a new full bag at once. If some medicine is left, she does nothing.

**In the first `T` minutes, during how many minutes does the patient get no medicine?** Answer for each of the `q` patients.

Write the function `dryMinutes(v, r, c, T)` (in Python and C: `dry_minutes`) that returns this count for one patient.
