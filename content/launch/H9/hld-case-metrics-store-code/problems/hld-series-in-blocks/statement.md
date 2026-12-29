**Write a class `Store` that keeps the metrics of a courier company: it adds points, sums them over a range, shrinks old blocks to one row, and says when an alarm should ring.**

A **point** is a value at a time in whole seconds. Points with the same name form a **series**. Time is cut into blocks of `size` seconds: block `b` holds the times from `b × size` to `b × size + size - 1`.

Somebody once put parcel numbers into names, and millions of series filled the memory. So the store holds at most `most` series.

The program makes one `Store(size, most)` and calls these methods. Points come in any order of time. Several may have the same name and time; all count.

- `add(name, at, value)`: return `True` if the point is stored. Return `False` and change nothing if its block is already shrunk, or if the name is new and the store holds `most` series. A name becomes a series with its first **stored** point and stays one for ever.
- `shrink(before)`: shrink every block that **ends** by `before`, that is `(b + 1) × size ≤ before`, for all series. It stays shrunk for ever, even if it had no points. In each series, the points of a shrunk block are replaced by 1 **row** with their count and sum; no points, no row. Return how many points and rows the whole store now holds.
- `total(name, start, end)`: return `(count, sum)` of the points with `start ≤ at < end`. **A row counts as if all its points were at the first second of its block**: it is in the range as a whole, or not at all.
- `alarm(name, limit, minutes, now)`: look at the last `minutes` full minutes before `now`. Minute `m` holds the times from `60 × m` to `60 × m + 59`, and the last full one is `now // 60 - 1`. Return `True` if in **each** of them there is at least one point and the average value is above `limit`. Rows count here by the same rule as in `total`.

For an unknown name, `total` returns `(0, 0)` and `alarm` returns `False`.
