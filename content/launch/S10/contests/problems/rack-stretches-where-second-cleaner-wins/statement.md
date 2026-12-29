Count the stretches of racks on which the second player wins a file deleting game.

- `n` racks are in a row. Rack `i` holds `f[i]` old files and has a delete limit `k[i]`.
- A game is played on a stretch of neighbouring racks from `l` to `r`. Asha and Bilal take turns, and Asha starts.
- In one turn a player picks **one rack** of the stretch and deletes at least `1` and at most `k[i]` of its files, but no more than are left.
- The player with no file left to delete loses. Both play as well as possible.

**Count the stretches `(l, r)` with `l ≤ r` on which Bilal, who moves second, wins.** Every stretch starts from the original numbers of files.

Write the function `patientWins(f, k)` (in Python and C: `patient_wins`) that returns this count.
