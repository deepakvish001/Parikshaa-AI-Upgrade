**Find the largest number of rupees that can be earned by polishing lots on `m` machines in `T` hours.** Machine `j` polishes `s_j` kilograms an hour.

There are `n` lots. Lot `i` has `p_i` kilograms, and every polished kilogram of it earns `v_i` rupees. Partial polishing is fine, and only the polished part earns: half a kilogram earns half of `v_i`.

- At any moment a machine works on at most one lot, and **a lot is on at most one machine**.
- A lot can be taken off a machine at any moment and put on the same or another machine, at once or later. This costs no time and can be done any number of times, also mid-hour.

The answer is always a whole number.

Write `bestValue(T, speeds, lots)` (in Python and C: `best_value`) that returns it.
