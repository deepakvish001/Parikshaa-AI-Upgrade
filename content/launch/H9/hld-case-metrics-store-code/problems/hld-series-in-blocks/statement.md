**Write a class `Store` that keeps the metrics of a courier company: it adds points, sums them over a range, shrinks old blocks to one row, and says when an alarm should ring.**

A **point** is a value at a time in whole seconds. Points with the same name form a **series**. Time is cut into blocks of `size` seconds: block `b` holds the times from `b × size` to `b × size + size - 1`.

Parcel numbers in names once filled the memory with series, so the store holds at most `most` series.

The program makes one `Store(size, most)` and calls these methods. Points come in any order of time, and equal ones all count.

- `add(name, at, value)`: return `True` if the point is stored. Return `False` and change nothing if its block is shrunk, or if the name is new and there are `most` series already. A name becomes a series with its first **stored** point and stays one for ever.
- `shrink(before)`: shrink every block that **ends** by `before`, that is `(b + 1) × size ≤ before`. It stays shrunk for ever, even if empty, and for all series, also those added later. A smaller `before` than an earlier one shrinks nothing new. In each series, the points of a shrunk block become 1 **row** with their count and sum; no points, no row. Return 1 number: the points left in the whole store plus the rows.
- `total(name, start, end)`: return `(count, sum)` of the points with `start ≤ at < end`. **A row counts as if all its points were at the first second of its block**: it is in the range as a whole, or not at all.
- `alarm(name, limit, minutes, now)`: look at the last `minutes` full minutes before `now`. Minute `m` holds the times from `60 × m` to `60 × m + 59`, and the last full one is `now // 60 - 1`. Return `True` if **each** minute, by itself, has at least one point and an average (its sum by its count) above `limit`. Count and sum are those of `total`, rows included.

For an unknown name, `total` returns `(0, 0)` and `alarm` returns `False`.

**In Java, C++ and JavaScript.**

- Java and C++: `total` returns a `Total` with `count` and `sum`; the sum is a `long` (`long long`).
- JavaScript: `total` returns `{ count, sum }`.
- `a // b` is division rounded down: `a / b` for whole numbers from 0 up in Java and C++, `Math.floor(a / b)` in JavaScript.
