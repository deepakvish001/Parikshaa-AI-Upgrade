Write two ticket classes whose `fare(int km)` adds a charge to the parent's fare.

`Ticket` is written: `Ticket(int base, int rate)` and virtual `int fare(int km) const`, which gives `base + rate * km`. `base` and `rate` are **private**.

- `NightTicket`, public child of `Ticket`, built as `NightTicket(int base, int rate, int extra)`: the `Ticket` fare **plus** `extra`.
- `LuggageNightTicket`, public child of `NightTicket`, built as `LuggageNightTicket(int base, int rate, int extra, int bags)`: the `NightTicket` fare **plus** `15` per bag. If `km` is `0`, the passenger never boarded, so add no bag charge.

The program holds all tickets as `Ticket*` and asks each for a trip's fare.
