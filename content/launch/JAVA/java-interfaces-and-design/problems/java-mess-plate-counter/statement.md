Write the interface `Plate` with `long price()` and `boolean ghee()`, one class for each kind of plate, and `static Plate make(String kind, int qty)` in the class `Counter`.

| kind | price of an order of `qty` | one call of `ghee()` |
|---|---|---|
| `roti` | 7 each, but every 6th roti is free | adds 2 for **each** roti, free ones too |
| `rice` | 30 each | adds 6 for each |
| `chai` | 12 each | not allowed |

`make` returns a **new** plate, or `null` for a kind the mess does not sell. `ghee()` returns `false` and changes nothing for chai; otherwise it adds the charge and returns `true`. Ghee may be added to one plate many times.

The program gives accepted orders tokens 1, 2, 3 and so on, keeps the plates and prints.
