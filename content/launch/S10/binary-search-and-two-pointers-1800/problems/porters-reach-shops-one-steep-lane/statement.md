A mandi has `n` stalls joined by `m` two-way lanes. Lane `j` joins stalls `u[j]` and `v[j]` and has slope `s[j]`. At stall `i` there are `a[i]` porters, and the shop there wants `b[i]` sacks.

Each porter carries **one** sack to one shop. A porter with stamina `x` can walk any lane with slope at most `x`. Besides, **one lane of your choice** gets a ramp: everyone may use that lane whatever its slope. A porter may walk any number of lanes, and lanes are never crowded.

**Find the smallest whole number `x ≥ 0` for which at least `p` sacks can be delivered.** If no stamina is enough, the answer is `-1`.

Write the function `leastStamina(n, p, a, b, lanes)` (in Python and C: `least_stamina`), where each lane is `u, v, s`.
