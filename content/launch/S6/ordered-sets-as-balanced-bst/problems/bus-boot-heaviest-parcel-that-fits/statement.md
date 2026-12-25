Parcels wait at a village bus stand to be sent to town. Two kinds of things happen, `q` times in all:

- `parcel w`: a parcel of weight `w` is left at the stand.
- `bus c`: a bus stops, and its boot can carry a total weight of `c`.

For a bus, the conductor loads one parcel at a time: **always the heaviest waiting parcel that still fits in the room left** in the boot. A loaded parcel leaves the stand. He repeats this until no waiting parcel fits, and then the bus goes.

**For every bus, give the number of parcels it took and the room left in its boot.**

Write the function `loadBuses(events)` (in Python and C: `load_buses`) that returns one pair for each bus.
