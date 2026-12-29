Work out when each shop retries after an outage, and how crowded the courier's busiest second is.

After an outage all our shops waited the same 8 seconds, came back in the same second, and the courier fell over again. So a drawn number now spreads the waits.

**Write `come_back(shops, base, top, limit)`.** Each shop has `shop` (its name), `failed_at` (a second), `tries` (how many of its calls have failed so far, 1 or more), `draw` (its drawn number, 0 to 999) and `retry_after` (the seconds the courier asked for, or `null`).

1. The **window** is `base * 2 ** (tries - 1)` seconds, but at most `top`.
2. The **spread** is `draw * (window + 1) // 1000`, a whole number from 0 to the window.
3. The shop comes back at `failed_at + spread`, or, if it has a `retry_after`, at `failed_at + retry_after + spread`.

**Return a dict:**

- `"back"`: a dict from each shop's name to the second at which it comes back;
- `"busiest"`: a list of two numbers, the second at which the most shops come back and how many they are. If several are equal, give the earliest;
- `"refused"`: how many calls are refused in all. The courier takes only `limit` calls in one second.
