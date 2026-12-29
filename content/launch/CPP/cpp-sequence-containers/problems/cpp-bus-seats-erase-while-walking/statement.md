Write `getDown(bus, stop)`: remove **every** rider whose stop is `stop`, keep the others in the same order, and return the tickets of the removed riders in the order they stood.

`bus` is a `vector<Rider>`, and `Rider` has `int ticket` and `int stop`.

The program makes riders board and calls your function at each halt. It prints how many got down, their tickets and how many are still inside, and at the end the tickets still inside.
