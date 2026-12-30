**Write a class `Balancer` that gives each school bus tracker a server on a circle, but gives no server a bus above its fair share.**

The circle has the positions `0` to `size - 1`; after `size - 1` comes `0`. The program has `spot(text, size)`: it starts with `h = 0`, and for each character `c`, from left to right, sets `h = (h + ord(c)) ** 3 % size`. Never use Python's `hash()`. Each server that is up has `points` points: `mor` stands at the positions of `1#mor`, `2#mor` and so on.

**Placing a bus.** `K` is the number of connected buses, this one included, and `N` the number of servers that are up. The cap is `(100 + extra) * K / (100 * N)`, rounded up to a whole number. Go forward around the circle from `spot(bus, size)`; a point exactly there is met first. Points on one position are met in alphabetical order of their servers. The first server met that holds fewer buses than the cap takes the bus. There always is one.

A placed bus stays, even when its server is above a later cap.

The program makes `Balancer(size, points, extra)`, with no servers, and calls:

- `up(name)`: the server comes up, empty. No bus moves.
- `connect(bus)`: place the bus and return its server. If it is connected already, only return its server.
- `close(bus)`: the bus is gone and its place is free. Ignore a bus that is not connected.
- `down(name)`: the server goes, and all its buses are disconnected at once. Then place them again one by one by the same rule, so `K` grows by 1 each time. The bus placed earliest goes first; a bus placed again counts as placed now. Return the tuples `(bus, new server)` as a list in this order.

**In Java, C++ and JavaScript.**

- Java and C++: `down` returns a list of `Move`, where `bus` and `server` stand for the tuple `(bus, new server)`.
- JavaScript: `down` returns an array of arrays `[bus, server]`.
- `ord(c)` is the code of a character: the `char` itself as a number in Java and C++, `c.charCodeAt(0)` in JavaScript.
