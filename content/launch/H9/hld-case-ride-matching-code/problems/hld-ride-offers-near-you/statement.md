**Write a class `Matcher` that offers each ride to the nearest free auto driver, one driver at a time, until one says yes.**

The program makes `Matcher(reach, wait, fresh)`. Places are `x, y` in metres, `now` is in whole seconds and never goes back. Drivers and rides are numbers; rides are numbered 1, 2, 3, … in the order they are asked.

- `at(now, driver, x, y)`: the driver's phone sends its place. It counts from now on, also while the driver has an offer or a rider. A driver seen for the first time is free.
- `ask(now, ride, x, y)`: a new ride with its pickup place. **Make an offer** for it.
- `yes(now, driver, ride)`: if this ride's open offer is with this driver, the driver takes the ride: return `True`. Otherwise return `False` and change nothing.
- `no(now, driver, ride)`: if this ride's open offer is with this driver, the offer ends and you make the next offer. Otherwise change nothing.
- `done(now, driver)`: the driver's ride is over and the driver is free again. If the driver is on no ride, change nothing.
- `tick(now)`: called once for every second, before the other calls of that second. Every open offer made at `now - wait` ends. First all of them end, then you make the next offer for each of these rides, smallest ride number first.

**Making an offer.** Choose the nearest driver, in a straight line, who

1. is at most `reach` metres from the pickup,
2. sent the last place at most `fresh` seconds ago,
3. is on no ride and has no open offer, and
4. was never offered this ride before.

If two are equally near, take the smaller number. If there is no such driver, the ride is closed and is never offered again.

`ask`, `no` and `tick` return a list of the offers they made, in order: pairs `(ride, driver)`, with `None` as the driver when nobody was found. An empty list means that there was no offer to make.

There can be 5,000 drivers and thousands of searches, so a search should look only at drivers near the pickup.

**In Java, C++ and JavaScript.**

- Java and C++: `ask`, `no` and `tick` return a list of `Offer` (`List<Offer>`, `vector<Offer>`), each with a `ride` and a `driver`. `driver` is `0` when nobody was found.
- JavaScript: they return an array of `{ ride, driver }`. `driver` is `null` when nobody was found.
