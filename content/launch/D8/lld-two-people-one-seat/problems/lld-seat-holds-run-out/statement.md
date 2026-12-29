**Write the class `HoldDesk`**, which keeps a seat for a person for a few minutes, until the person pays or the time is over.

The interface `Clock` is given: `now()` returns the present minute. It never goes back. Use only this clock, never the real time, and start no thread or timer of your own.

- `HoldDesk(seats, clock, minutes)`: all seats are free. A hold made at minute `t` runs while `now() < t + minutes`. From minute `t + minutes` on it is over, and the seat is free again.
- `hold(seat, person)`: a free seat is now held by this person: `true`. When this person's own hold on it still runs: `true`, but its end **does not move**. In every other case `false`.
- `pay(seat, person)`: when this person's hold still runs, the seat is sold for ever: `true`. Otherwise `false`, also when the hold is over and nobody else took the seat.
- `release(seat, person)`: when this person's hold still runs, the seat is free: `true`. Otherwise `false`.
- `state(seat)`: `"free"`, `"held"`, `"sold"`, or `"unknown"` for a seat that is not in the list. The other methods return `false` for such a seat.
- `freeCount()`: how many seats are free now.

**All methods may be called from many threads at once.** A payment and a new hold for the same seat may never both succeed at the same minute.
