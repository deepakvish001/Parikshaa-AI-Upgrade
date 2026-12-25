At night a bus depot collects the ticket stubs. The data is a list of **buses**; each bus is a list of **trips**; each trip is a list of ticket numbers. A stub torn so badly that its number cannot be read is written as `0`.

**Write the function `all_tickets(depot)`.** Return one flat list with every ticket number that is not `0`, bus by bus, trip by trip, in the order they stand. Repeated numbers stay. A bus may have no trips and a trip no tickets. Do not change `depot` or any list inside it.

There can be very many short trips, so your function must stay fast. The program around it prints how many tickets you returned, their sum and the list.
