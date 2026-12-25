A conductor's machine starts a trip with `seats = new Array(n)`: it has length `n` and nothing stored in it. When a passenger takes a seat, the fare is stored at that seat's index (a pass holder's fare is `0`). When the passenger gets down, `undefined` is stored there. So a seat that was used and is now empty is **not** the same as a seat that nobody ever used.

**Write `seatReport(seats)`.** It returns an object `{ never, vacated, riding, money }`:
- `never`: an array of the seat numbers (counted from `1`) that were never used, in increasing order
- `vacated`: how many seats were used and are empty now
- `riding`: how many seats have a passenger now
- `money`: the sum of the fares of those passengers

Do not change `seats`.
