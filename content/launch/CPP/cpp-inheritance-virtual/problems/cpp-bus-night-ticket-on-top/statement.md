A bus company has three tickets. The class `Ticket` is written for you: `Ticket(int base, int rate)` and the virtual `int fare(int km) const`, which gives `base + rate * km`. Its `base` and `rate` are **private**.

**Write two classes.**
- `NightTicket`, a public child of `Ticket`, built as `NightTicket(int base, int rate, int extra)`. Its fare is the `Ticket` fare **plus** `extra`.
- `LuggageNightTicket`, a public child of `NightTicket`, built as `LuggageNightTicket(int base, int rate, int extra, int bags)`. Its fare is the `NightTicket` fare **plus** `15` for every bag. If `km` is `0`, the passenger never boarded with the bags, so no bag charge is added.

The program holds all tickets as `Ticket*` pointers and asks each one for the fare of a trip.
