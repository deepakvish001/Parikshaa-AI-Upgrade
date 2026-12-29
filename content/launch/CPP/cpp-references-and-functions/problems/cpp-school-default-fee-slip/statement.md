Write `int fee(int cls, int months, int percent, int bus)` with **default values** for the last three, so `fee(cls)`, `fee(cls, months)`, `fee(cls, months, percent)` and `fee(cls, months, percent, bus)` all work.

- `months` not written: `3` months (a quarter).
- `percent` not written: no concession, `0`.
- `bus` not written: `400` rupees a month. A written `0` means no bus.

Tuition for one month is `500 + 45 * cls`. The concession is `percent` per cent of **one month's tuition**, rounded **down** to a whole rupee, and never applies to the bus. The fee is `months` times (tuition minus concession plus bus).

The program calls `fee` with only the filled boxes of each slip, prints each fee and then the total.
