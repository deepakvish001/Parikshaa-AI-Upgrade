**Write a class `Ring` that finds the server of a dairy's milk order on a circle of positions, and says how much of the circle each server holds.**

The circle has the positions `0` to `size - 1`; after `size - 1` comes `0` again. The program already has the function `spot(text, size)`, which gives the position of a text; call it, and never Python's `hash()`. It starts with `h = 0`, and for each character `c`, from left to right, it sets `h = (h + ord(c)) ** 3 % size`.

A server stands on the circle at several points; a stronger machine gets more of them. A server `kamal` with 3 points stands at the positions of the texts `1#kamal`, `2#kamal` and `3#kamal`.

**Who owns a position:** from the position itself go forward, to larger numbers and from `size - 1` on to `0`, until you meet a point. Its server is the owner. A point that lies exactly on the position counts, with no step. When points of different servers lie on one position, the server whose name is first in alphabetical order owns it, and the other points there count for nothing.

The program makes `Ring(size, servers)`, where `servers` is a list of tuples `(name, points)`, and calls:

- `owner(key)`: return the name of the server that owns the position `spot(key, size)`.
- `share(name)`: return how many of the `size` positions this server owns. It can be 0.

**In Java, C++ and JavaScript.**

- Java and C++: `servers` is a list of `Server`, each with a `name` and its `points`.
- JavaScript: `servers` is an array of arrays `[name, points]`.
- `ord(c)` is the code of a character: the `char` itself as a number in Java and C++, `c.charCodeAt(0)` in JavaScript.
