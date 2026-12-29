For every bus, give the number of parcels it takes and the room left in its boot.

There are `q` events at a bus stand:

- `parcel w`: a parcel of weight `w` is left at the stand.
- `bus c`: a bus stops, and its boot can carry a total weight of `c`.

A bus is loaded one parcel at a time: **always the heaviest waiting parcel that still fits in the room left**. A loaded parcel leaves the stand. This repeats until no waiting parcel fits, and then the bus goes.

**For every bus, return the number of parcels and the room left.**

Write the function `loadBuses(events)` (in Python and C: `load_buses`) that returns one pair for each bus.
