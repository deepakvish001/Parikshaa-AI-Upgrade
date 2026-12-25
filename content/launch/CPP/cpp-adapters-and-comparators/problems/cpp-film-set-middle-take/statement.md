On a film set every take gets a rating. Takes are numbered `1, 2, 3, ...` as they are shot. Line up the takes that are still kept, lowest rating first; **equal ratings: the smaller take number first**. With `m` takes, the **middle take** is the one at position `(m + 1) / 2`, rounded down, counted from `1`.

**Write the class `Reel`**:
- `void shoot(int rating)`: shoot the next take.
- `void scrap(int take)`: throw a take away.
- `void rate(int take, int rating)`: give a take a new rating.
- `int middle()`: the number of the middle take, or `-1` if none is kept.

`scrap` and `rate` do nothing when that take was never shot or is already scrapped.
