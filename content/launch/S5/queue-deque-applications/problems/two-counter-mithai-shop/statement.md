Sharma Mithai Bhandar in Agra has two packing counters, `A` and `B`. Each counter packs one order at a time, in the order the customers joined its line. A customer who arrives looks at both counters and joins the one with **fewer people**, counting the person whose order is being packed. If both have the same number of people, the customer joins `A`.

There are `n` customers, listed in arrival order. Customer `i` arrives at minute `a` and the order needs `s` minutes of packing. Packing of a customer starts when the customer arrives or when the person before them at that counter is finished, whichever is later. Two rules decide the ties in time:

- a person whose packing ends at minute `a` has already left when a customer arrives at minute `a`;
- customers who arrive at the same minute choose one by one, in input order.

**For every customer, print the counter they join and the minute their packing is finished.**

Use one queue per counter that holds the finish times of the people there. Write two functions:

- `pickCounter(a)` removes everyone who has finished by minute `a` and returns `0` for counter `A` or `1` for counter `B`;
- `joinCounter(c, a, s)` adds the customer to counter `c` and returns the finish time.

In Python and C the names are `pick_counter` and `join_counter`. Finish times can be much bigger than `2^31`, so use 64-bit integers.
