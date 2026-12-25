A city bus machine writes one line for every ticket: the stop where the rider got on and the fare. Conductors type the stop name by hand, so `Depot`, `depot` and `DEPOT` mean the **same stop**. Pass holders get a ticket with fare `0`.

**Write the function `paid_stops(tickets, min_fare)`.** `tickets` is a list of tuples `(stop, fare)`. Return a **set** of the stop names, in lower case, that have at least one ticket with a fare of `min_fare` or more. Do not change `tickets`.

The program around the function prints the size of your set and then its names in alphabetical order.
