Late buses wait at a depot. Each bus has a number `no`, the minutes it is `late`, and the `riders` waiting for it.

**Write the class `Bus`** with `Bus(no, late, riders)`, the attribute `no`, and an order so that `a < b` means "`a` must leave before `b`":

1. The bus that is **more** late leaves first.
2. If equally late, the bus with **more** riders leaves first.
3. If both are equal, the **smaller** number leaves first.

The program around the class is written for you. It uses `<` through `heapq`, `sorted`, `min` and `max`, and runs `q` commands:

- `add no late riders`: the bus joins the depot. It prints `ok`. No two waiting buses have the same number.
- `go`: the first bus leaves (`heappop`). It prints its number.
- `list`: prints the numbers of all waiting buses, from the first to the last (`sorted`).
- `first` and `last`: print the number of the bus that would leave first (`min`) or last (`max`).

`go`, `list`, `first` and `last` print `none` when no bus waits.
