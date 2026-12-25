Meera counts the new rose buds in her garden every day. Day `1` had `a` buds and day `2` had `b` buds. From day `3` on, the garden follows one fixed rule. The buds of day `d` are:

`p` times the buds of day `d-1`, plus `q` times the buds of day `d-2`, plus `r` times the day number `d`, plus `s`.

**Find the number of buds on day `n`, modulo `1000000007`.** The day can be very far away.

Write the function `budsOnDay(n, a, b, p, q, r, s)` (in Python and C: `buds_on_day`) that returns this number.
