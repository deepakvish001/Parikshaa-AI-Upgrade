The chain's new hospital in Dindigul wants to switch to your software on Monday. Ms. Reshma keeps the check list: the database answers, the backup can be read back, the night staff can sign in, and so on. Her sheet says "done" nearly everywhere. But one check passed three weeks ago and failed yesterday, one was tested on a database that has been replaced since, and one has a permission to open without it that ran out on Friday.

**Write `go_live(checks, results, waivers, day)`.** `day` is the opening day, `YYYY-MM-DD` like all days.

- `checks`: dicts with `name`, `needs` (names of checks that must be settled before this one means anything), `fresh_days`, and `may_waive` (`true` or `false`).
- `results`: dicts with `check`, `day` and `passed`, in any order. For one check only the **latest day** counts; on the same day, the one further down the list.
- `waivers`: dicts with `check` and `until`. A waiver holds when `until` is `day` or later **and** the check has `may_waive`.

Give each check one state. Take the first that fits:

1. `waiting`: a check in its `needs` is neither `passed` nor `waived`.
2. `passed`: the result that counts is a pass, at most `fresh_days` days before `day`.
3. `waived`: it has a waiver that holds.
4. `not_done`: it has no result. `failed`: the result that counts is a failure. `too_old`: it is a pass from more than `fresh_days` days before.

Return `{"go": …, "states": …, "first": …}`. `go` is `true` when every check is `passed` or `waived`. `states` is a dict from names to states. `first` is the list of checks to work on now, those that are `not_done`, `failed` or `too_old`: first the one that **holds up** the most others, and on equal numbers the one that stands earlier in `checks`. A check holds up another when the other needs it, directly or through further checks.
