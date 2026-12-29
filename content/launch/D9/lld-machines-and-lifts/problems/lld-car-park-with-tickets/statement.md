**Write the classes `HourlyFee` and `CarPark`**: a car park that finds spots, hands out tickets and works out fees.

There are three sizes, from small to large: `bike`, `car`, `truck`. A vehicle fits into a spot of its own size or of a larger one.

The interface `FeeRule` is given: `fee(size, minutes)` returns the rupees for a vehicle that stayed so long.

`HourlyFee(freeMinutes, rates)`: `rates` is a map from size to rupees an hour. A stay of up to `freeMinutes` costs `0`. A longer one costs the rate for every started hour of the **whole** stay. The program goes on changing its map; a `HourlyFee` keeps the rates it was made with.

`CarPark(feeRule)` starts without levels.

- `addLevel(bikes, cars, trucks)`: a new open level with so many spots of each size. Returns its number: `1`, `2`, `3` and so on.
- `closeLevel(level)`, `openLevel(level)`: `false` when there is no such level or it is so already. No vehicle is sent to a closed level; those inside stay and may leave.
- `setFeeRule(rule)`: for vehicles that come from now on. **One that is already inside pays by the rule it came in under.**
- `park(plate, size, minute)`: returns the ticket number, or `0` when this plate is already inside or no spot fits. Tickets count `1`, `2`, `3` and so on; a refusal uses up no number. The smallest size of spot that fits and is free on any open level is taken, there on the lowest level.
- `leave(ticket, minute)`: frees the spot and returns the fee for the size of the **vehicle**, not of the spot. `-1` when no vehicle inside has this ticket.
- `where(plate)`: the level and the size of the spot, like `2 car`, or `none`.
- `free(size)`: how many spots of exactly this size are free on open levels.

The program has several car parks at once, and a rule of its own, `FlatFee`.

In Python the names are `add_level`, `close_level`, `open_level` and `set_fee_rule`.
