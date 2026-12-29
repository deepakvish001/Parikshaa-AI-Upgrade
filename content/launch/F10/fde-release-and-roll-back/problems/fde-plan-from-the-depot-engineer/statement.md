Check a plan that changes a table's columns, and find the first night after which ticket sales would break.

All stations of a metro write into one table, and its engineer wants `zone` to become `fare_zone`. Old and new software versions often run **side by side** for days.

**Write `first_bad_night(columns, versions, running, plan)`.**

- `columns`: each column today, with `true` if it is **required** (a row without it is refused).
- `versions`: for each software version the columns it `reads` and `writes`. `running`: the versions that run today.
- `plan`: the steps in order, one a night, the first is night 1.

The steps:

- `{"do": "add", "column": c}`: a new column, not required. Old rows have nothing in it: it has **gaps**.
- `{"do": "fill", "column": c, "from": d}`: copies `d` into the gaps of `c`. If `d` has no gaps, `c` has none now. If `d` has gaps, nothing changes for `c`.
- `{"do": "require", "column": c}` and `{"do": "free", "column": c}`: make it required, or not required.
- `{"do": "drop", "column": c}`: removes it.
- `{"do": "start", "version": v}`: `v` runs too, beside the others. `{"do": "stop", "version": v}`: `v` runs no more.

After each step every running version sells tickets. If one of them does not write a column that is **not** required, that column has gaps (again).

Then the night is **bad** for the first of these that is true:

1. `"gone"`: a running version reads or writes a column that is not there.
2. `"refused"`: a required column has gaps, or some running version does not write it.
3. `"gaps"`: a running version reads a column that has gaps.

**Return `{"night": k, "why": reason, "column": c}` for the first bad night, or `None`.** If several columns fit the reason, name the first in alphabetical order.
