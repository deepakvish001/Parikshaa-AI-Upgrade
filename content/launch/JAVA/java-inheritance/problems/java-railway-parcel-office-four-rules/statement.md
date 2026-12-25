A railway parcel office stamps a charge on every parcel. An express office does the same work its own way. The classes `Parcel` (field `int weight`) and `Fragile extends Parcel` (field `int layers`) are written for you.

**Write `Office` and `ExpressOffice extends Office`.**

`Office`:
- a field `long rate` that starts at `10`, not `final`
- a field `final long seal`, set in the constructor to `header()`
- `long header()` returns `500 + rate`
- `long stamp(Parcel p)` returns `p.weight * rate`, plus `2 * layers` if the object is really a `Fragile`
- `long stamp(Fragile f)` returns `30` plus what `stamp` answers for the same object held as a `Parcel`
- `void keep(long amount)` adds a charge to the register, and `long lastSum(int k)` returns the sum of the last `k` charges kept (all of them if there are fewer)

`ExpressOffice`:
- declares **its own field** `long rate` that starts at `25` (the inherited one stays `10`)
- `header()` returns `100 + rate`
- `stamp(Parcel p)` returns what `Office` charges for `p`, plus `p.weight * rate`
- it declares no other `stamp`
