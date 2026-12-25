There are `n` islands and `m` boat lanes. Each lane joins two different islands and can be sailed both ways. No two lanes join the same pair.

A tour boat starts at island `s` and sails exactly `K` lanes, one after another, ending at island `t`. Islands and lanes may be used again and again. There is one rule, because the passengers hate it: **the boat never sails a lane and then, as its very next move, sails the same lane back.**

**Count the different tours, modulo `10^9 + 7`.** A tour is the list of islands visited in order.

Write the function `countCruises(n, m, s, t, K, lanes)` (in Python and C: `count_cruises`) that returns this count.
