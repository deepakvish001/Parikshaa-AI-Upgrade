Stops on a highway, known by their kilometre mark, are opened and closed, and a passenger at kilometre `x` asks about the stops around them.

**Write the class `Route`** with these functions.
- `void open(int km)` adds a stop; opening an open stop changes nothing.
- `void close(int km)` removes the stop; closing a missing stop changes nothing.
- `int hereOrAhead(int x)` gives the smallest open stop `≥ x`.
- `int ahead(int x)` gives the smallest open stop `> x`.
- `int behind(int x)` gives the largest open stop `< x`.

Each of the last three returns `-1` if there is no such stop. The program around the class is written for you.
