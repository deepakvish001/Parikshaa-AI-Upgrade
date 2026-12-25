A local train starts at the first station, goes to the last one, and comes back to the first. On the way out and back it announces every station where it stops. The last station is announced **once**, at the turn.

**Write the class `RoundTrip`.** `RoundTrip(stations)` takes a list of names. The object is its own **iterator**: it has `__iter__`, which returns the object itself, and `__next__`, which returns the next announced name. After the journey is over, `__next__` raises `StopIteration`, and it keeps raising it on every later call.

For stations `a b c` the names are `a b c b a`. With one station there is only that one name.

The program around the class is written for you. It runs **two** trains of the same route at the same time.
