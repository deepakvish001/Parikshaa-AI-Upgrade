A railway yard sends goods trains on `k` routes, one after another in a fixed rotation: trip `1` is on route 1, trip `2` on route 2, ..., trip `k` on route `k`, trip `k+1` on route 1 again, and so on. The register has `n` entries, where `a[i]` is the load of trip `i`.

The station master says that on one route the load can never drop: **for every `i > k`, `a[i]` must be at least `a[i-k]`**. You may overwrite any entry with any whole number you like.

**Find the fewest entries you must change so that the whole register obeys the rule.**

Write the function `fewestChanges(k, a)` (in Python and C: `fewest_changes`) that returns this number.
