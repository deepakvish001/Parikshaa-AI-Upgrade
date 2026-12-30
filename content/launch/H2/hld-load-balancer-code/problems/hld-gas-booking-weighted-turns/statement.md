**Write a class `Weighted` that shares the bookings of a gas-cylinder agency among servers of different strength, by the rule below.**

A server of weight 3 is to get 3 bookings for each 1 of a server of weight 1, but with other servers in between where possible. The program makes one `Weighted(servers)`; `servers` is a list of pairs `(name, weight)`. It never changes the order of the servers.

Every server has a **score**, 0 at the start. `pick()` is called for each booking and does this:

1. Add to each server's score its own weight.
2. Choose the server with the highest score. On a tie, choose the one that stands first in the list.
3. Take the **sum of all weights** away from the chosen server's score. The other scores stay.
4. Return the chosen server's name.

`change(name, weight)` gives a server a new weight, and then sets the scores of **all** servers back to 0, also when the new weight equals the old one. The name is always one of the list.

A weight may be 0: such a server gets no booking until its weight changes. When all weights are 0, `pick()` returns `None` and changes nothing.

**In Java, C++ and JavaScript.**

- Java and C++: `servers` is a list of `Server`, with `server.name()` and `server.weight()` in Java, `server.name` and `server.weight` in C++.
- JavaScript: `servers` is an array of pairs `[name, weight]`.
- For `None`, `pick` returns `null` in Java and JavaScript, `nullopt` in C++.
