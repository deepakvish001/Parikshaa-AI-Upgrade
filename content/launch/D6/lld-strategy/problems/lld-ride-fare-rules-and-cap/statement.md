**Write seven classes for the fares of an auto stand**: `PerKm`, `PerMinute`, `Surge`, `Capped`, `HoursBetween`, `LongerThan` and `FareDesk`.

Three things are given. A `Ride` has the fields `km`, `minutes`, `hour` (`0` to `23`) and `area`. The interface `Fare` has one method, `price(ride)`. The interface `Condition` has one method, `matches(ride)`, which returns true or false.

Fares:

- `PerKm(base, perKm)`: `base` rupees and `perKm` for each km.
- `PerMinute(perMinute, least)`: `perMinute` for each minute, but at least `least`.
- `Surge(fare, percent)`: the price of `fare` and `percent` % of it on top. The part on top is rounded down.
- `Capped(fare, most)`: the price of `fare`, but at most `most`.

Conditions:

- `HoursBetween(start, end)`: from hour `start` on, and before hour `end`. When `start` is larger than `end`, the time goes over midnight: `22` and `5` match `22`, `23`, `0` to `4`. The two are never equal.
- `LongerThan(km)`: the ride has more than `km` km.

`FareDesk(usual)` starts without rules:

- `addRule(name, condition, fare)` puts a rule at the end. When the name is already there, the new condition and the new fare take the place of the old ones, and the place in the order stays.
- `dropRule(name)` and `capRule(name, most)` return `false` when there is no such rule, otherwise `true`. After `capRule`, rides under this rule cost at most `most`. All caps that a rule has got hold together. A new `addRule` with this name starts without them.
- `charge(ride)` returns `name price` of the first rule that matches the ride. When no rule matches, it returns `usual price`, with the price of the fare `usual`.

**One fare object may be used in many places**: in several rules, as the usual fare and inside other fares. A cap on one rule must not be felt anywhere else.

The program has a fare and a condition of its own, `RoundUp` and `InArea`. In Python the methods are `add_rule`, `drop_rule` and `cap_rule`.
