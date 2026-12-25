A film festival has `n` screenings. Screening `s` has a number of seats and a price a seat. **Design the booking system.**

A booking asks for `k` seats with a **pass**:

| Pass | Pays for `k` seats | Most seats in one booking |
|---|---|---|
| `regular` | `price * k` | no limit |
| `student` | `price * k // 2` | `4` |
| `crew` | `0` | `2` |

Write `State`, an `Enum` with `CONFIRMED`, `WAITING` and `CANCELLED`. Write an abstract class `Pass` with an abstract method `cost(price, k)`, one subclass for each pass, and a class method `Pass.of(name)` that returns the pass object. Keep a booking in a dataclass.

`Festival(screenings)` gets a list of `(seats, price)` pairs. Screenings are numbered from `1`, and so are bookings, over the whole festival. Its methods return a list of lines:

- `book(s, name, k)`: `not allowed` if `k` is over the pass limit or over the seats of the screening; no booking number is used. Else, if **nobody is waiting** for this screening and `k` seats are free, it is confirmed: `B confirmed A`, where `B` is the booking number and `A` the amount paid. Else it joins the end of the line: `B waiting`.
- `cancel(b)`: `no booking` if `b` does not exist or is cancelled. A confirmed booking frees its seats and returns `refund R`: the amount paid minus `10` a seat, but not below `0`. A waiting booking leaves the line and returns `removed`.
- After **any** successful cancel, look at the front of that screening's line. While it fits in the free seats, confirm it and add the line `promoted B A`. Stop at the first one that does not fit, even if a later one would.
- `info(b)`: `no booking` if `b` does not exist; else the state name and the money the festival still holds from it.
- `show(s)`: `free F waiting W`, where `W` counts bookings in the line.
- `money()`: all money paid minus all money refunded.
