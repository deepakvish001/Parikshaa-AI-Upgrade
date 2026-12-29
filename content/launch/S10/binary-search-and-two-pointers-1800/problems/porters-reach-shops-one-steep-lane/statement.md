Find the smallest stamina with which at least `p` sacks can be delivered.

- A mandi has `n` stalls and `m` two-way lanes. Lane `j` joins `u[j]` and `v[j]` and has slope `s[j]`.
- Stall `i` has `a[i]` porters, and its shop wants `b[i]` sacks.
- Each porter carries **one** sack to one shop. A porter with stamina `x` can walk any lane with slope at most `x`.
- **One lane of your choice** gets a ramp: everyone may use it whatever its slope.
- Porters may walk any number of lanes, and lanes are never crowded.

**Find the smallest whole number `x ≥ 0` for which at least `p` sacks can be delivered.** If no stamina is enough, the answer is `-1`.

Write the function `leastStamina(n, p, a, b, lanes)` (in Python and C: `least_stamina`), where each lane is `u, v, s`.
