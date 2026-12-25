On a long safari the scouts wrote down `n` bird sightings, one after another. Sighting `i` is a bird of kind `c_i`. There are `m` kinds of birds.

Now they cut the notebook into **days**. Every day is a block of neighbouring sightings, every sighting belongs to exactly one day, and one day holds **at most `L`** sightings.

A kind `s` is **fully studied** on a day when that day has it **exactly** `need_s` times: not fewer and not more. Each time this happens, the camp gets `worth_s` points. The same kind can give points on many days. But every day costs `C` points for tents and food.

**Find the largest total score (points minus the cost of all days). Among all cuts with that score, find the smallest number of days.** The score may be negative, and the notebook must still be cut completely.

Write the function `bestDays(n, L, C, need, worth, seen)` (in Python and C: `best_days`) that returns the score and the number of days.
