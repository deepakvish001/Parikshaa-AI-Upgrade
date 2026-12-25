A school office works out fees from slips. A slip always has the class, and parents may stop writing after any box.

**Write the function** `int fee(int cls, int months, int percent, int bus)` with **default values** for the last three, so that the calls `fee(cls)`, `fee(cls, months)`, `fee(cls, months, percent)` and `fee(cls, months, percent, bus)` all work:

- `months` not written: a quarter, `3` months.
- `percent` not written: no concession, `0`.
- `bus` not written: the usual bus charge, `400` rupees a month. A written `0` means no bus.

Tuition for one month is `500 + 45 * cls`. The concession is `percent` per cent of **one month's tuition**, rounded **down** to a whole rupee. It never applies to the bus. The fee is `months` times (tuition minus concession plus bus).

The program around the function reads each slip, calls `fee` with only the boxes that are filled, prints each fee and then the total.
