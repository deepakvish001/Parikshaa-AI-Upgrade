Cut a list of `n` bird sightings into days so that the total score is as large as possible.

- Sighting `i` is a bird of kind `c_i`. There are `m` kinds.
- Every day is a block of neighbouring sightings. Every sighting is in exactly one day, and a day holds **at most `L`** sightings.
- A day earns `worth_s` points for kind `s` if the day has that kind **exactly** `need_s` times: not fewer, not more. The same kind can earn points on many days.
- Every day costs `C` points.

**Find the largest total score (points minus the cost of all days). Among all cuts with that score, find the smallest number of days.** The score may be negative, and the list must still be cut completely.

Write the function `bestDays(n, L, C, need, worth, seen)` (in Python and C: `best_days`) that returns the score and the number of days.
