A film unit keeps a call sheet of planned shots. A `Shot` has a date (`day`, `month`, `year`), a `crew` size and a `title`.

The sheet is ordered like this: the **earlier date** comes first; on the same date the **bigger crew** comes first; if both are equal, the title that is smaller alphabetically comes first. Two shots are the same shot only when date, crew and title are all equal.

**Write `operator<` for `Shot` and the class `CallSheet`:**
- `bool add(const Shot& s)`: puts `s` on the sheet; `false` if it is there already.
- `bool cancel(const Shot& s)`: removes `s`; `false` if it is not there.
- `int size() const`: the number of shots.
- `const Shot* first() const`: the first shot in order, or `nullptr` if the sheet is empty.
- `vector<Shot> all() const`: all shots in order.
