At ten in the evening forty sheets are waiting. Last month the loader stopped for every small change, and the jewellery maker's stock stood still for two days. Then somebody switched the checks off, and wrong weights went in. The owner says: "Stop only what must be stopped, tell me the rest, and if all of them make the same mistake, it is probably **our** mistake."

**Write `decide_night(contract, sheets)`.** `contract` has `columns`, each with `name`, `type` and `must` (`true` when reports need it), and two limits: `percent` and `together`. A sheet has `workshop`, `columns` (each `name` and `type`), `rows`, `usual` (its usual number of rows, 0 for a new workshop) and `odd`, a dict from column to the number of cells that do not fit.

Find the reasons of each sheet. A reason is `[kind, column]`, and it is a **stop** or a **warning**:

- No rows: the stop `["empty", ""]`, and nothing else about this sheet is looked at.
- Fewer than half of `usual`: the stop `["short", ""]`.
- A contract column that the sheet does not have: `lost`. A stop if it is a `must`, else a warning.
- A contract column that is there with a type that does not fit: `type`. A stop if it is a `must`, else a warning. A type fits when it is the same, when the contract says `text`, or when the contract says `decimal` and the sheet `whole`.
- A contract column whose type fits, but with odd cells: `odd`. A stop if it is a `must` **and** its odd cells are more than `percent` percent of the rows; else a warning.
- A column that the contract does not know: the warning `new`.

A sheet with at least one stop is **held**; every other sheet is loaded, whatever its warnings are. One bad sheet never holds another.

When the same stop reason stands in `together` sheets or more, it is **ours**: nobody calls the workshops about it. The sheets are held all the same.

Return a dict:

- `load` and `held`: the workshops, in the order of `sheets`;
- `ours`: `[kind, column, count]` for each such stop reason, where `count` is the number of sheets;
- `call`: `[workshop, reasons]` for each held sheet that has stop reasons other than ours, in the order of `sheets`; only those reasons, sorted;
- `tell`: `[kind, column, count]` for each warning, counted over all sheets, also the held ones.

Sort `ours` and `tell` by the most sheets first, then by kind, then by column.
