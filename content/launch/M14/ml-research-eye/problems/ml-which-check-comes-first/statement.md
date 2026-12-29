Find the cheapest way to run checks until the right fix is known, with a fixed plan and with an adaptive one.

**Write three functions**, the first used by the other two:

- `is_over(causes, fix, shows)`: is the search over when exactly `causes` (from 0) are still possible?
- `fixed_plan(fix, price, kit, kit_price, shows)`: smallest cost of a good fixed plan.
- `adaptive_plan(weight, fix, price, kit, kit_price, shows)`: smallest expected cost as a fraction in lowest terms, (top, bottom).

`fix`, `price`, `kit`, `kit_price` are lists; `shows[e][h]` is the outcome of check `e` under cause `h`.

- Exactly one of `H` **causes** is true, with probability weight / total weight. Each has a **fix** number; causes may share one.
- `E` **checks**, each with a price and a fixed outcome per cause (no chance).
- `kit[e]` is 0, or a kit number from 1 whose price is paid once, before the first check needing it.

A cause is **still possible** if it agrees with all outcomes seen. The search is over when (1) all possible causes have the same fix, or (2) no check has two different outcomes among them. Over at the start: cost 0. Otherwise you must continue.

A **fixed plan** names its checks in advance and runs all; it is good if the search is over afterwards whatever the cause; cost = prices plus needed kits. An **adaptive plan** picks each next check from outcomes so far and stops as soon as the search is over; judged by **expected** cost.
