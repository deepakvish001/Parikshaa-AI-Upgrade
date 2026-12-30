**Write a class `Healthy` that takes sick servers of a bus pass office out of the turns, brings them back when they are well, and picks a server for each request.**

The program makes one `Healthy(names, n, m)`: `names` is the list of servers. At the start all servers are **in**, and the turn stands at the first.

`check(name, ok)` brings the result of one health check of one server. `ok` is `True` for a good answer and `False` for a bad one.

- A server that is **in** goes **out** after `n` bad answers in a row. A good answer sets this count to 0.
- A server that is **out** comes back **in** after `m` good answers in a row. A bad answer sets this count to 0.
- After each such change the server starts to count from 0. The results of other servers do not matter to it.

`pick()` returns the server for one request. Begin at the server where the turn stands and go along the list, after the last to the first, until you find a server that is in. Return its name; the turn then stands at the server **right after it in the list**, in or out. `check` never moves the turn.

**When all servers are out, `pick()` acts as if all were in:** it returns the server where the turn stands and moves the turn by 1. This changes no server's state or count.

**In Java, C++ and JavaScript.**

- `names` is a `List<String>` in Java, a `vector<string>` in C++ and an array in JavaScript.
- `ok` is `true` for a good answer and `false` for a bad one.
