The last step of 7 for the company with the bicycle stands. On Monday the stands are to leave the old program. Meenal wants one page: go or no go, which stands start, and what the others wait for. She will read it aloud in front of the owner, so every number must hold.

All six steps are ready in the starter. `run_all` has run them on the customer's files: two nights of `sync`, a morning of the agent, and the golden set. **Write `go_live(job)`.** `job` has:

- `day`: the day of the start, such as `"2026-12-07"`;
- `master`: the master list, records with an `id`;
- `match`: the result of `match_stands`, with `pairs` (from the stand to the `id`) and `ask` (from the stand to a list of `id`s);
- `nights`: two dicts, for the first and the second night, each with `writes` (a number), `clash` (from the stand to its fields) and `failed` (a list of stands);
- `cards`: the board now, from the stand to its card with `permit`, `valid_till`, `cycles`, `allowed`, `open`;
- `log`: the entries of the pilot and of this morning, in order: `{"ask": [[stand, before, after], ...], "yes": ...}` or `{"write": stand, "cycles": after}`;
- `score`: the result of step 6.

**`stop`**: what stops the whole start. A list of:

- `"sync"`: the second night still wrote something. The same sheet twice must be a quiet night.
- `"answers"`: `percent` is below 90, or in some kind fewer than three in four questions passed.
- `"approval"`: a write in the log has no yes of its own. It needs an **earlier** `ask` with a yes and a line with the same stand and the same number after. One line allows one write.

**`wait`**: for every record of the master list that cannot start, from its `id` to the list of all its reasons:

- a record without a stand in `pairs` has one reason: `"match"` if its `id` is in some list of `ask`, otherwise `"missing"` (a stand on a bad row of the sheet ends here too);
- a record whose stand has no card has one reason: `"board"`;
- for all others, each that is true: `"board"`: the stand is in `clash` or `failed` of the **second** night; `"closed"`: the card is not `open`; `"permit"`: no `valid_till`, or it is before `day`; `"cycles"`: more cycles than `allowed`.

**`ready`**: the `id`s of all other records of the master list. **`soon`**: the ready ones whose permit ends at most 30 days after `day`, the earliest end first, then the smaller `id`.

**`decision`**: `"no go"` when `stop` is not empty or fewer than 80 percent of the records are ready; otherwise `"go"` when all are ready, and `"go with some"` when not.

Return the dict with `decision`, `stop`, `ready`, `wait` and `soon`.
