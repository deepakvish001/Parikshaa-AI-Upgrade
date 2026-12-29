Decide from a check list whether a hospital can go live on a given day, and which checks to work on first.

A new hospital wants to switch to your software on Monday. The sheet says "done" nearly everywhere, but some results are old, one check failed since, and a permission to open without a check has run out.

**Write `go_live(checks, results, waivers, day)`.** `day` is the opening day, `YYYY-MM-DD` like all days.

- `checks`: dicts with `name`, `needs` (names of checks that must be settled first), `fresh_days`, and `may_waive` (`true` or `false`).
- `results`: dicts with `check`, `day` and `passed`, in any order. For one check only the **latest day** counts; on the same day, the one further down the list.
- `waivers`: dicts with `check` and `until`. A waiver holds when `until` is `day` or later **and** the check has `may_waive`.

Give each check the first state that fits:

1. `waiting`: a check in its `needs` is neither `passed` nor `waived`.
2. `passed`: the result that counts is a pass, at most `fresh_days` days before `day`.
3. `waived`: it has a waiver that holds.
4. `not_done`: it has no result. `failed`: the result that counts is a failure. `too_old`: it is a pass from more than `fresh_days` days before.

**Return `{"go": …, "states": …, "first": …}`**:

- `go`: `true` when every check is `passed` or `waived`.
- `states`: a dict from names to states.
- `first`: the checks that are `not_done`, `failed` or `too_old`. The one that **holds up** the most others comes first; on a tie the one earlier in `checks`. A check holds up another that needs it, directly or through further checks.
