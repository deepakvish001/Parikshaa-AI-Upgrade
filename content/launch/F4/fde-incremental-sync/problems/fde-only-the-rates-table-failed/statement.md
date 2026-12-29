Every night the cold storage chain copies its tables to the mandi portal: owners, crops, rates, lots and more. Last night one rate was typed as `12,50`, the `rates` table failed, and the program stopped there. In the morning no table after it was fresh, and the traders saw lots that had been sold.

**Write `sync_tables(tables, marks, copy)`** for one night.

- `tables` is the list of tables in the order in which they must be done. Each has `name` and `needs`, the names of tables that must be right first (a lot points to its owner). A table always stands after those it needs.
- `marks` is a dict from table name to the mark of its last good copy. Change it in place; it is kept for the next night.
- `copy(name, since)` copies the changes of one table. Give it the table's mark, or `0` when it has none yet. It returns the new mark, or `None` when nothing had changed: then the old mark stays as it is.
- `copy` raises `TableError(text)` when this one table cannot be copied. The others can still go on.
- `copy` raises `SourceDown` when the whole storage cannot be reached. Then do not call `copy` again tonight.

Each table ends tonight in one of these states, with a note:

| State | When | Note |
|---|---|---|
| `"ok"` | it was copied | `""` |
| `"failed"` | `copy` raised for it | the text of the `TableError`, or `"source down"` |
| `"waiting"` | a table it needs did not end `"ok"` tonight, so it is not copied | the first such name in its `needs` |
| `"not tried"` | the source went down before its turn | `""` |

After the source went down, every table left is `"not tried"`, whatever it needs. The mark of a table that is not `"ok"` does not change.

Return `{"tables": [[name, state, note], …], "night": word}`, with the tables in the given order. The word is `"down"` if the source went down; otherwise `"good"` if all are ok, `"failed"` if none is, and `"partial"` if some are.
