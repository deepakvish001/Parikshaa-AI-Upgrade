**Rewrite the class `DeliveryDesk` so that new cities can be opened while the program runs.** The starter holds the working code. It knows two cities, and its rules sit in ifs inside ifs.

`fee(city, total, km)` returns the delivery fee in rupees for an order of `total` rupees, `km` kilometres away:

- `-1` (we do not deliver) when `total` is below `99`, when the city is not open, or when `km` is more than the city's `maxKm`;
- otherwise `0` when `total` is at least the city's `freeFrom`;
- otherwise `base + perKm * km`.

An order that we do not deliver gets `-1` even if `total` is large.

Every new `DeliveryDesk()` starts with these two cities:

| city | `base` | `perKm` | `maxKm` | `freeFrom` |
|---|---|---|---|---|
| `pune` | 20 | 5 | 12 | 500 |
| `nashik` | 15 | 4 | 8 | 400 |

**New:** `openCity(name, base, perKm, maxKm, freeFrom)` opens a city on this desk and returns true. From then on `fee` follows the same rules for it. If the city is already open, the call returns false and changes nothing.

The program uses two desks. A city opened on one is not open on the other.

In Python the new method is `open_city`.
