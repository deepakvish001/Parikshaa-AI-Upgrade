Buses leave from the stand outside a railway station. Each city has its own queue of passengers.

**Write the class `Depot`.** `Depot(h)` starts with no passengers.
- `join(city, name)`: the passenger stands at the back of that city's queue.
- `urgent(city, name)`: the passenger stands at the front.
- `board(city, k)`: up to `k` passengers leave from the front. Return their names in that order (an empty list if nobody waits).
- `merge(a, b)`: the bus of `a` is cancelled. Its whole queue goes to the back of `b`'s queue, in the same order. If `a` and `b` are the same, nothing changes.
- `waiting(city)`: how many wait for that city.
- `recent()`: the names of the last `h` passengers who boarded, oldest first.
- `top()`: the city with the most passengers boarded so far, as `(city, count)`; ties go to the city that comes first in dictionary order. `None` if nobody has boarded.
- `cities()`: how many cities have at least one passenger waiting.

The code that reads the input and calls your class is written for you.
