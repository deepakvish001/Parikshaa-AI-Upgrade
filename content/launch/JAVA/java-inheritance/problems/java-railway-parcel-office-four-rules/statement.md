Write `Office` and `ExpressOffice extends Office`, which charge parcels. `Parcel` (`int weight`) and `Fragile extends Parcel` (`int layers`) are written.

`Office`:
- field `long rate` starting at `10`, not `final`
- field `final long seal`, set in the constructor to `header()`
- `long header()` returns `500 + rate`
- `long stamp(Parcel p)` returns `p.weight * rate`, plus `2 * layers` if the object is really a `Fragile`
- `long stamp(Fragile f)` returns `30` plus what `stamp` answers for the same object held as a `Parcel`
- `void keep(long amount)` adds a charge to the register; `long lastSum(int k)` is the sum of the last `k` charges kept (all if fewer)

`ExpressOffice`:
- declares **its own field** `long rate` starting at `25` (the inherited one stays `10`)
- `header()` returns `100 + rate`
- `stamp(Parcel p)` returns what `Office` charges for `p`, plus `p.weight * rate`
- declares no other `stamp`
