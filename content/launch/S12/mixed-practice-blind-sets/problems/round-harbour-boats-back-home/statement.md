A round harbour has `n` berths numbered `0` to `n − 1`, with one boat in each. Every evening all boats move at once: **the boat in berth `i` goes to berth `(a · i) mod n`**. The numbers `a` and `n` share no factor other than 1, so two boats never get the same berth.

After an evening's move, a boat is **lucky** if it is in the berth where it was on the very first day, before any move. It gets one lamp for that evening.

**Count the lamps given over the first `D` evenings, over all boats**, modulo `1000000007`.

Write the function `luckyTotal(n, a, D)` (in Python and C: `lucky_total`) that returns this count.
