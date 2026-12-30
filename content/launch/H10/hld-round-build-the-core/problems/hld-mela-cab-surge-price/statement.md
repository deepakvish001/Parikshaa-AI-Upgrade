**Write a class `Surge` that sets a cab company's price in each area of a town, in percent of the normal fare (100 is normal).**

The program makes one `Surge(window, hold, step, cap, near)`. `near` is a dict from every area to the list of its neighbours. Times are whole seconds; `now` never goes back. All numbers are whole; use no floats.

**`ping(now, at, cab, area)`**: the free cab `cab` was in `area` at time `at`; `area` is `None` when it was not free. Pings can arrive late and in any order (`at` is at most `now`). Of each cab only one ping matters: the one with the largest `at`; if equal, the one that arrived last.

**`ask(now, area, rider)`**: a rider looks at the price. Return the percent.

- If this rider was given a promise in this area at time `t` and `now < t + hold`, return the promised percent again. Asking again does not move its end.
- Otherwise return the area's present price. That is a new promise, given at `now`.

**`tick(now)`**: work out new prices for all areas, and return them as a dict from area to percent. Prices change only here; every area starts at 100. A time `x` is **fresh** if `x > now - window`.

1. An area's **riders** are the different riders whose last `ask` in this area is fresh. Every `ask` counts for this, also one answered by a promise. One rider can count in several areas.
2. An area's **cabs** are those whose one ping that matters is fresh and names this area.
3. **Demand** is (2 × the area's own riders) + the riders of all its neighbours. **Supply** is made in the same way from cabs.
4. The **target** is 100 if demand is at most supply. Otherwise it is `cap` if supply is 0, and else the smaller of `cap` and `100 × demand / supply` rounded down.
5. The price moves up or down towards the target by half of the distance, rounded up, but by at most `step`. So 120 with target 145 moves by 13 to 133, if `step` allows it.

**In Java, C++ and JavaScript.**

- When a cab's `area` is `None`, you get `null` (Java, JavaScript) or `nullopt` (C++, where `area` is an `optional<string>`).
- Java: `near` is a `Map` from an area to a `List` of names, and `tick` returns a `Map` from area to percent. C++: a `map` in both places, with a `vector` of names in `near`.
- JavaScript: `near` is an object, `near[area]` an array. `tick` returns an object such as `{ ghat: 140, mela: 140 }`.
