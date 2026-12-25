A ship is tied along the quay of a port. It has containers in `n` bays. Bay `i` is at position `x` and holds `q` containers.

There are `m` cranes. A crane can lift from a bay only if its position is inside the crane's reach `[l, r]`. It needs `s` minutes for one container. A crane lifts one container at a time and moves between bays in no time. All cranes work at the same time, and one container is lifted fully by one crane.

**Find the smallest number of whole minutes in which every container can be lifted off.**

Write the function `fastestUnload(bays, cranes)` (in Python and C: `fastest_unload`) that returns this number, or `-1`.
