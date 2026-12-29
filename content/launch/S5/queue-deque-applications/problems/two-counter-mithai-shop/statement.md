A shop has two counters, `A` and `B`, each packing one order at a time in line order. A customer joins the counter with **fewer people** (counting the one being packed), or `A` on a tie. `n` customers are listed in arrival order; customer `i` arrives at minute `a` and needs `s` minutes. Packing starts on arrival or when the person before at that counter finishes, whichever is later.

- A person whose packing ends at minute `a` has already left when someone arrives at minute `a`.
- Customers arriving in the same minute choose one by one, in input order.

**For every customer, print the counter and the minute their packing finishes.**

Use one queue of finish times per counter. Write `pickCounter(a)`, which removes everyone finished by minute `a` and returns `0` for `A` or `1` for `B`, and `joinCounter(c, a, s)`, which adds the customer to counter `c` and returns the finish time. In Python and C the names are `pick_counter` and `join_counter`. Finish times can be much bigger than `2^31`: use 64-bit integers.
