Write an iterator over the station names of a train that goes from the first station to the last and comes back. The last station is given **once**, at the turn.

**Write the class `RoundTrip`.** `RoundTrip(stations)` takes a list of names. The object is its own **iterator**: it has `__iter__`, which returns the object itself, and `__next__`, which returns the next name. After the journey is over, `__next__` raises `StopIteration`, and it keeps raising it on every later call.

For stations `a b c` the names are `a b c b a`. With one station there is only that one name.

The program around the class runs **two** trains of the same route at the same time.
