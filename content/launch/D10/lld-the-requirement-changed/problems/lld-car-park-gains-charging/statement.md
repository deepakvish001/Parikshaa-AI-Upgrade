**Extend the working `CarPark` with charging points and with passes**, and write the first two passes, `PeriodPass` and `MinutesPass`. The code in your editor already parks cars and takes the hourly fee.

What works today and must stay:

- The slots are numbered from `1` to `slots`. A car takes the lowest free number it may use.
- `enter(plate, needsCharger, now)` returns the slot, or `0` when the car is already inside or finds no slot.
- `fee(plate, now)` tells what the car would pay if it left now, and **changes nothing**. `leave(plate, now)` returns the same number and frees the slot. Both return `-1` for a car that is not inside.
- `free()` returns the numbers of all free slots, lowest first.
- Every started hour of `60` minutes costs `rate`; `0` minutes cost `0`.

What is new:

- `CarPark(slots, charging, rate, unitPrice)`: the slots in the list `charging` have a charger.
- A car that needs a charger takes only a slot with one. Any other car takes a slot without a charger, and one with a charger only when no other is free.
- `charge(plate, units)` adds units of current to this stay: `false` when the car is not inside or its slot has no charger. The fee gets `units` × `unitPrice` on top.
- The interface `Pass` is given. `minutesToPay(from, to)` says how many minutes of a stay from `from` to `to` are still to be paid; the started hours are counted on these. It only answers. `stayed(from, to)` tells the pass, once, that a car has left after this stay.
- `PeriodPass(first, last)`: the minutes from `first` up to, not including, `last` are free.
- `MinutesPass(minutes)` holds prepaid minutes. A stay uses them up; the minutes beyond them are to be paid.
- `setPass(plate, pass)` gives a car a pass in place of its old one, inside the car park or not. The pass held when the fee is asked counts for the whole stay. **Several cars may share one pass object.** No pass pays for current.

The program has a pass of its own, `FreeStays`.

In Python the methods are `minutes_to_pay` and `set_pass`.
