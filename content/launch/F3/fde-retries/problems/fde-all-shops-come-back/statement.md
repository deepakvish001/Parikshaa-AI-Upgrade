Our program books pickups for hundreds of shops. One evening the courier went down for a minute, and every shop's call failed in the same second. All of them waited the same 8 seconds, came back in the same second, and the courier fell over again. Support now wants every wait spread by a drawn number, and a report that shows whether the plan is good enough.

**Write `come_back(shops, base, top, limit)`.** Each shop has `shop` (its name), `failed_at` (a second), `tries` (how many of its calls have failed so far, 1 or more), `draw` (its number from the draw, 0 to 999), and `retry_after`: the seconds that the courier asked for, or `null`.

1. The shop's **window** is `base * 2 ** (tries - 1)` seconds, but at most `top`.
2. Its **spread** is `draw * (window + 1) // 1000`: a whole number from 0 to the window, each about equally often.
3. Without a `retry_after` the shop comes back at `failed_at + spread`. With one it comes back at `failed_at + retry_after + spread`, so never sooner than the courier asked.

Return a dict:

- `"back"`: a dict from each shop's name to the second at which it comes back;
- `"busiest"`: a list of two numbers, the second at which the most shops come back and how many they are. If several seconds have equally many, give the earliest;
- `"refused"`: the courier takes only `limit` calls in one second and refuses the rest. How many calls does it refuse in all?
