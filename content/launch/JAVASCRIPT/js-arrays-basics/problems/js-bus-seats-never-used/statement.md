**Write `seatReport(seats)`**, which reports on a sparse array of bus seats.

The trip starts with `seats = new Array(n)`: length `n`, nothing stored. When a passenger takes a seat, the fare is stored at that index (a pass holder's fare is `0`). When the passenger gets down, `undefined` is stored there. So a used seat that is now empty is **not** the same as a seat nobody ever used.

It returns an object `{ never, vacated, riding, money }`:
- `never`: an array of the seat numbers (counted from `1`) that were never used, in increasing order
- `vacated`: how many seats were used and are empty now
- `riding`: how many seats have a passenger now
- `money`: the sum of the fares of those passengers

Do not change `seats`.
