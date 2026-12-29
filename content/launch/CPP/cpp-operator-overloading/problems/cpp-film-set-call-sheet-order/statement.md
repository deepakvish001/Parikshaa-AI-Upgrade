Write `operator<` for `Shot` and the class `CallSheet`, which keeps planned shots in order. A `Shot` has a date (`day`, `month`, `year`), a `crew` size and a `title`.

Order: **earlier date** first; same date, **bigger crew** first; both equal, the alphabetically smaller title first. Two shots are the same only when date, crew and title are all equal.

`CallSheet`:
- `bool add(const Shot& s)`: put `s` on the sheet; `false` if it is there already.
- `bool cancel(const Shot& s)`: remove `s`; `false` if it is not there.
- `int size() const`: the number of shots.
- `const Shot* first() const`: the first shot in order, or `nullptr` if empty.
- `vector<Shot> all() const`: all shots in order.
