**Change the electricity office's code so that a `Meter` works with any tariff and can change its tariff in the middle of a month.** Your editor holds the code as it is today. It gives right bills for three kinds of tariff, but `Meter` asks each tariff for its class.

The interface `Tariff` is given. It has one method, `cost(day, night)`: what `day` units used by day and `night` units used by night cost together. All money is in paise.

- `SlabTariff(limit, low, high)`: day and night units are added up. The first `limit` of them cost `low` each, the rest cost `high` each.
- `FlatTariff(fixed, rate)`: `fixed` once, also when nothing was used, and `rate` for each unit.
- `NightTariff(dayRate, nightRate)`: `dayRate` for each day unit, `nightRate` for each night unit.

`Meter(tariff)` starts with no units.

- `use(day, night)` adds units.
- `switchTo(tariff)` changes the tariff from now on. **The units used before stay charged by the older tariff.** The new tariff starts to count from `0` units, so a slab begins again, also when it is the same tariff as before.
- `due()` returns the cost of everything so far: each stretch between two switches by its own tariff, added up. It changes nothing.

Two needs are new: `switchTo` as described, and tariffs that the office has not written. The program has one of its own, `SolarTariff`. The same tariff object may be used by several meters at once.

In Python the method is `switch_to`.
