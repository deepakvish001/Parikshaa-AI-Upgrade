Step 3 of 7 for the company with the bicycle stands. A new permit board shows one card for every stand. Each night your job brings the matched stands from the sheet to the board. By day the people at the stands correct cards by hand, and nobody forgives a job that wipes out their work. The network at night is bad too.

Steps 1 and 2 are ready in the starter, and so is the board. **Write `sync(rows, export, sent, board)`.**

- `rows`: from the stand to what its card should show: `place`, `permit`, `valid_till`, `cycles`, `allowed`, `open` (always `True`). Only stands that have their record are here.
- `export`: the whole result of `read_export`.
- `sent`: from the stand to the values that this job last brought to the card. A stand can be missing here, and so can single fields. Do not change `sent` itself.
- `board.read(stand)` gives a copy of the card with its `version`, or `None`. `board.write(stand, change, version)` changes the fields in the dict `change`; `version` is the one you read, `0` for a new card. It returns `200` when saved, `409` when the card has another version by now, and `0` when no answer came: then the write **may or may not** have been saved.

**Every stand of `rows`.** No card: write the whole row. Otherwise look at each field in which card and row differ:

- the card still shows what was last sent: write the row's value;
- the row has what was last sent: a person changed the card, leave it;
- anything else, also when nothing was sent for this field: a **clash**. Leave the card.

All changes of a stand go in one write, and with nothing to change there is no write. After `409` or `0`, read again and decide again. After 4 writes without a `200` the stand has failed.

**Stands that are gone**: in `sent`, but on no row of the sheet, good or bad. Close their cards with the change `{"open": False}`, by the same rule of 4 writes; a card that is missing or closed already needs no write and counts as closed. But close **nothing** and hold them all when a bad row has no readable stand, or when more than one in five of the stands in `sent` are gone.

Return `{"sent", "clash", "closed", "held", "failed"}`. The last three are lists of stands; `clash` goes from the stand to the list of its fields in dispute. The new `sent` is for tomorrow: for a stand of `rows` it has the row's values, but a field in dispute stays as it was in the old `sent` (or stays missing). Failed and held stands stay as they were, closed ones leave it, all others stay.
