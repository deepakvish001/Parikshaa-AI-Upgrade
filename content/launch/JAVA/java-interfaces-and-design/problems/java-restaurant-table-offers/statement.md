A restaurant has 50 tables. Each table keeps the prices of its dishes and **one offer**. A new table has the offer `none`.

| offer | rupees taken off |
|---|---|
| `none x` | 0 |
| `flat x` | `x`, but only if the food total is at least `3 × x` |
| `percent x` | `x`% of the food total, rounded down, at most 150 |
| `star x` | `x`% of the **costliest** dish on the table, rounded down |

The offer is applied to whatever is on the table **at the moment of asking**, also to dishes added after the offer was chosen.

**Write:**

- the interface `Offer` with `long off(long food, long costliest)` and a `static Offer of(String word, int x)` that returns `null` for any other word;
- the interface `Billable` with `long food()`, `long off()` and a `default long due()`: take `after = food() - off()` and add a service charge of `after / 20`;
- the class `Table implements Billable, Comparable<Table>` with the constructor `Table()`, `void add(int price)` and `void use(Offer o)`. Tables are compared by `due()`.

The program that reads commands and prints is written for you.
