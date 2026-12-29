Read a wagon record whose fields may have their old names or their new ones.

A cement plant shows incoming wagons on a screen at its gate. The railway renames three fields, one zone at a time, so both kinds of record arrive, and half of the rows are empty.

| On the screen | Old name | New name |
|---|---|---|
| `wagon` | `wagon` | `wagon_no` |
| `late` | `delay_min` | `late_min` |
| `loaded` | `loaded` | `is_loaded` |

**Write `read_wagon(record)`.** `record` is one record of the feed, a dict. Its other fields do not matter.

1. For each field take the value under the **new** name. Only if it is not there, take the one under the old name.
2. `null` (`None` in Python) counts as not there. `0` and `false` are real values.
3. If neither name has a value, the field is `None`.
4. If a record has both names and the values differ, the new name wins.

**Return a dict** with `wagon`, `late`, `loaded` and `old`. `old` is the list of the old names whose value you used.
