**Write a class `Platform` that sells an API of mandi prices: keys, limits, metering and a bill that adds up.**

It is made once, as `Platform(plans, grace)`. `plans` maps a plan's name to a dict with `fee`, `free`, `price` and `rate`. Money is whole paise; use no floats. `now` is in seconds and never goes back. The month is `now // 2592000`, the minute `now // 60`.

- `open(account, plan)` comes once, first of all for the account; it starts with this plan.
- `change(now, account, plan)`: from the **start of the next month** on, this plan holds for rate and bill. A month's last change counts.

**Keys** are named `"k1"`, `"k2"`, `"k3"` and so on in the order made, over all accounts.

- `make_key(now, account)` returns a new key that works from now on.
- `replace(now, key)` returns a new key for the same account. The old one works until just before `now + grace`. If `key` was never made, does not work at `now` or was replaced before, return `None` and change nothing.

**`call(now, key, request, units)`** returns the first of these that fits:

1. `"bad key"` if no such key works at `now`.
2. `"ok"` if this account ever had a call with this `request` id accepted, by any key. This repeat counts for nothing, whatever its `units`.
3. `"slow down"` if the account, over all keys, already has `rate` calls accepted in this minute. Nothing is counted or remembered.
4. `"ok"`: accepted; its `units` go to this key in this month.

**`bill(account, month)`** returns `(total, lines)` from the calls and changes made so far, with the plan of that month, also for a future month.

- `used` is the account's units in the month, over all keys. The **charge** is `(used - free) × price / 1000` rounded up, or 0 if `used` is at most `free`. `total` is `fee` plus the charge.
- `lines` has `(key, amount)` for each key with units in that month, even if the amount is 0, in the order made. Each key first gets `charge × its units / used` rounded down. The paise left over go one each to the keys that lost the largest fractions; on a tie, the key made earlier.

**In Java, C++ and JavaScript.**

- `make_key` is `makeKey`. `None` is `null` (Java, JavaScript) or `nullopt` (C++).
- Java and C++: `plans` maps a name to a `Plan` with `fee`, `free`, `price` and `rate`. `bill` returns a `Bill` with `total` and `lines`, a list of `Line` with `key` and `amount`.
- JavaScript: `plans` is an object, `plans[name].fee`. `bill` returns `[total, lines]`, and each line is `[key, amount]`. Amounts may be numbers or `BigInt`.
- An amount fits in 64 bits, but `units × price` does not, and `charge × units` does not either. Use `BigInteger` (Java), `__int128` (C++) or `BigInt` (JavaScript) there.
- `a // b` is division rounded down: `a / b` for whole numbers from 0 up in Java and C++, `Math.floor(a / b)` in JavaScript.
