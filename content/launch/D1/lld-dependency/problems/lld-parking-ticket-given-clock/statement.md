**Write the class `ParkingTicket`**, which works out a parking fee from a clock that is passed in.

The interface `Clock` is given. Its method `now()` returns the time as whole minutes. The time never goes back.

`ParkingTicket(clock)` is made when a car comes in: the car's time starts at `clock.now()`. From then on the ticket asks this clock whenever it needs the time.

**The price of a stay** of `m` minutes: up to and including `15` minutes it is `0`. For longer stays, every full day of `1440` minutes costs `150`. The rest of the minutes cost `20` for each started hour, but never more than `150`.

- `fee()` returns what must be paid now: the price of the stay from coming in until now, less what was paid already. But if a payment was made and at most `10` minutes have passed since the last one, it is `0`.
- `pay()` returns the same number as `fee()` and marks it as paid now. If that number is `0`, nothing changes: this is not a payment, and the `10` minutes do not start again.
- `leave()` returns `true` when `fee()` is `0`, and the car is out. Otherwise it returns `false` and nothing changes. Once the car is out, `fee()` and `pay()` return `0` and `leave()` returns `false`, for ever.

The program has two clocks, `gate` and `tower`, that show different times, and sets them by hand. Tickets with both clocks are in use together.
