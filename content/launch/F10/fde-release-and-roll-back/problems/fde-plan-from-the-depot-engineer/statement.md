The metro's tickets lie in one table that all stations write into. Farida, the depot engineer, wants to change its columns: `zone` shall become `fare_zone`. New software reaches the stations over several days, so an old and a new version often run **side by side**. She sends you her plan, one step a night, and asks: "Will the stations sell tickets on every one of these days?"

**Write `first_bad_night(columns, versions, running, plan)`.**

- `columns`: each column of the table today, with `true` if it is **required** (a row without it is refused).
- `versions`: for each software version the columns it `reads` and `writes`. `running`: the versions that run today.
- `plan`: the steps in order, the first one is night 1.

The steps:

- `{"do": "add", "column": c}`: a new column, not required. The old rows have nothing in it: it has **gaps**.
- `{"do": "fill", "column": c, "from": d}`: copies `d` into the gaps of `c`. If `d` has no gaps, `c` has none now. If `d` has gaps, nothing changes for `c`.
- `{"do": "require", "column": c}` and `{"do": "free", "column": c}`: make it required, or not required.
- `{"do": "drop", "column": c}`: removes the column.
- `{"do": "start", "version": v}`: `v` runs too, beside the others. `{"do": "stop", "version": v}`: `v` runs no more.

Between two nights every running version sells tickets. So after each step, if some running version does not write a column that is **not** required, that column has gaps (again).

A night is **bad** if, after its step, one of these is true. Look in this order:

1. `"gone"`: a running version reads or writes a column that is not there;
2. `"refused"`: a required column has gaps, or some running version does not write it;
3. `"gaps"`: a running version reads a column that has gaps.

Return `{"night": k, "why": reason, "column": c}` for the first bad night, or `None` if there is none. If several columns fit the reason, name the first in alphabetical order.
