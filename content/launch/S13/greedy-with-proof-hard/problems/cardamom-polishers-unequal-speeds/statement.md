A cooperative in Idukki has `m` machines that polish cardamom. Machine `j` polishes `s_j` kilograms an hour. Today the machines run for `T` hours.

There are `n` lots. Lot `i` has `p_i` kilograms, and every polished kilogram of it earns `v_i` rupees. A lot does not have to be polished completely, and only the polished part earns money: half a kilogram earns half of `v_i`.

- At any moment, a machine works on at most one lot, and **a lot is on at most one machine**, because it stays in one sack.
- A lot can be taken off a machine at any moment and put on the same or another machine at once or later. This costs no time, and it can be done as often as you like, also in the middle of an hour.

**Find the largest number of rupees that can be earned in the `T` hours.** It is always a whole number.

Write the function `bestValue(T, speeds, lots)` (in Python and C: `best_value`) that returns it.
