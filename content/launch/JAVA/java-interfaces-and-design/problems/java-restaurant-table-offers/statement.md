Write `Offer`, `Billable` and `Table` for 50 restaurant tables. Each table keeps its dish prices and **one offer**; a new table has `none`.

| offer | rupees taken off |
|---|---|
| `none x` | 0 |
| `flat x` | `x`, but only if the food total is at least `3 × x` |
| `percent x` | `x`% of the food total, rounded down, at most 150 |
| `star x` | `x`% of the **costliest** dish on the table, rounded down |

The offer applies to whatever is on the table **at the moment of asking**, also dishes added after it was chosen.

- interface `Offer` with `long off(long food, long costliest)` and `static Offer of(String word, int x)`, `null` for any other word;
- interface `Billable` with `long food()`, `long off()` and `default long due()`: take `after = food() - off()` and add a service charge of `after / 20`;
- class `Table implements Billable, Comparable<Table>` with `Table()`, `void add(int price)` and `void use(Offer o)`; tables compare by `due()`.

The command program is written.
