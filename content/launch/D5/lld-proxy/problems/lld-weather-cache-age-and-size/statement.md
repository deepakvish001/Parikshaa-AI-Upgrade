**Write the class `CachedWeather`**, which stands in front of a slow weather station and keeps its answers for a while.

Two interfaces are given: `Weather` with `report(city)`, which returns a word, and `Clock` with `now()`, the minute. The time never goes back. The station answers `down` when it is out of order.

`CachedWeather(real, clock, maxAge, maxSize)` is itself a `Weather`. It keeps at most one answer for a city and at most `maxSize` answers in all. The **age** of an answer is `now()` minus the minute when it was fetched.

`report(city)` works like this:

1. A kept answer of age `maxAge` or less is returned. `real` is not called.
2. Otherwise `real.report(city)` is called once.
   - If the reply is `down`, a kept answer for the city is returned, however old it is; without one, `down` is returned. `down` is never kept, and nothing leaves the cache.
   - Any other reply is kept with this minute, in place of an old answer for the city, and returned.
3. Before a city that has no kept answer gets a place in a **full** cache, room is made: all answers older than `maxAge` leave. If none was that old, the city whose last `report` call lies furthest back leaves.

Returning a kept answer counts as a `report` call for the city, also in the case `down`, but it does not make the answer younger.

- `forget(city)` drops the city's answer. It returns true if there was one, otherwise false.
- `cities()` returns the cities with a kept answer, fresh or old: the one with the oldest last `report` call first.
