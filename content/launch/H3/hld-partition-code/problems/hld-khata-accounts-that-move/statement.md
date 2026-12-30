**Write a class `Ring` that keeps kirana khata accounts on servers around a circle, and lists which accounts move, and to whom, when a server joins or leaves.**

The circle has the positions `0` to `size - 1`; after `size - 1` comes `0` again. The program already has `spot(text, size)`, the position of a text. It starts with `h = 0`, and for each character `c`, from left to right, it sets `h = (h + ord(c)) ** 3 % size`. Never use Python's `hash()`.

Every server on the circle has `points` points. Server `neem` with 2 points stands at the positions of `1#neem` and `2#neem`.

**Owner of an account:** start at `spot(key, size)` and go forward, from `size - 1` on to `0`, until the first point; a point exactly at the start counts. Its server is the owner. Several servers may have a point on one position. Then, of those on the circle now, the name first in alphabetical order owns that point.

The program makes one empty `Ring(size, points)` and calls:

- `join(name)`: the server comes onto the circle with all its points.
- `leave(name)`: the server goes, with all its points. It may join again later.
- `put(key)`: store the account and return its owner's name. A stored key is not stored twice; its owner is returned again.

`join` and `leave` return a list of tuples `(key, old, new)`: every stored account whose owner has changed, with the owner before and after, in alphabetical order of the keys. An account whose owner is the same is not in the list.

**In Java, C++ and JavaScript.**

- Java and C++: `join` and `leave` return a list of `Move`, where `key`, `from` and `to` stand for the tuple `(key, old, new)`.
- JavaScript: `join` and `leave` return an array of arrays `[key, old, new]`.
- `ord(c)` is the code of a character: the `char` itself as a number in Java and C++, `c.charCodeAt(0)` in JavaScript.
