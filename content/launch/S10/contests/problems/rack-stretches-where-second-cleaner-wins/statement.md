Two engineers, Asha and Bilal, clean old log files from a row of `n` racks. Rack `i` holds `f[i]` old files and has a delete limit `k[i]`.

For one night they pick a stretch of neighbouring racks, from rack `l` to rack `r`, and play on it. They take turns, and Asha starts. In one turn a player picks **one rack** of the stretch and deletes at least `1` and at most `k[i]` of its files. A player cannot delete more files than are left. The player who has no file left to delete loses. Both play as well as possible.

**Count the stretches `(l, r)` with `l ≤ r` on which Bilal, who moves second, wins.** Every stretch starts from the original numbers of files.

Write the function `patientWins(f, k)` (in Python and C: `patient_wins`) that returns this count.
