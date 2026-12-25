A ropeway line has `n` stations. The district must buy one cabin for every station. Station `i` has `count[i]` offers. Each offer is a cabin with a paint `colour`, a motor `maker` and a `cost`.

For safety and easy repairs, the cabins of two neighbouring stations must have **different colours and also different makers**. Stations that are not neighbours may repeat anything.

**Find the smallest total cost of choosing one offer at every station.** If it cannot be done, print `-1`.

Write the function `cheapestLine(n, count, colour, maker, cost)` (in Python and C: `cheapest_line`). The offers of all stations come one after another in the lists `colour`, `maker` and `cost`: first the `count[0]` offers of the first station, then those of the next one.
