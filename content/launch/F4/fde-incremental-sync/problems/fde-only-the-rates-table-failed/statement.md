**Write `sync_tables(tables, marks, copy)`** for one night: copy every table that can be copied, even when one fails, and report how each table ended.

A cold storage chain copies its tables to the mandi portal every night. Last night one rate was typed as `12,50`, the `rates` table failed, and the program stopped there. No table after it was fresh.

- `tables`: the tables in the order they must be done. Each has `name` and `needs`, the names of tables that must be right first. A table always stands after those it needs.
- `marks`: a dict from table name to the mark of its last good copy. Change it in place; it is kept for the next night.
- `copy(name, since)` copies the changes of one table. Give it the table's mark, or `0` when it has none. It returns the new mark, or `None` when nothing had changed: then the old mark stays.
- `copy` raises `TableError(text)` when only this table cannot be copied. The others can go on.
- `copy` raises `SourceDown` when the whole storage cannot be reached. Do not call `copy` again tonight.

Each table ends in one of these states, with a note:

| State | When | Note |
|---|---|---|
| `"ok"` | it was copied | `""` |
| `"failed"` | `copy` raised for it | the text of the `TableError`, or `"source down"` |
| `"waiting"` | a table it needs did not end `"ok"` tonight, so it is not copied | the first such name in its `needs` |
| `"not tried"` | the source went down before its turn | `""` |

After the source went down, every table left is `"not tried"`, whatever it needs. The mark of a table that is not `"ok"` does not change.

**Return `{"tables": [[name, state, note], …], "night": word}`**, tables in the given order. The word is `"down"` if the source went down; otherwise `"good"` if all are ok, `"failed"` if none is, `"partial"` if some are.
