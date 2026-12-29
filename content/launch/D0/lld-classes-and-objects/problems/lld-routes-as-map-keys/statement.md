**Write the class `Route`**: the stops of a bus in their order. Two routes with the same stops in the same order are **one and the same value**, so a fare stored under one is found with the other.

- `Route(stops)`: takes a list of stop names, at least one. The program uses that list again for other routes, so a later change of it must not change the route.
- `stops()`: the stops in order, as **a new list**. The program clears every list it gets.
- `withStop(stop)`: returns a new `Route` with `stop` added at the end. The old route stays as it is.
- `reversed()`: returns a new `Route` with the stops in the opposite order. The old route stays as it is.

Equal means: as many stops, and the same name at every place. `ab`, `c` is not equal to `a`, `bc`, and a route is in general not equal to its reverse. How a map learns this depends on the language:

- Python: `__eq__(other)` and `__hash__()`; the methods are called `with_stop` and `reversed`.
- Java: `equals(Object other)` and `hashCode()`.
- C++: `operator==` and `size_t hash() const`, which the program's `unordered_map` uses.
- JavaScript: `equals(other)`, and `key()`, a text that is the same for equal routes and different for all others. The program uses it as the key, because a `Map` cannot be taught to compare objects.

Equal routes must give the same hash. Different routes may, but need not, give different ones.
