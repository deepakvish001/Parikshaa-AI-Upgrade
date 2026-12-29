A cement plant shows incoming wagons on a screen at its gate. The data comes from a freight railway's status feed. The railway is giving three fields new names, one zone at a time, so for some months both kinds of record arrive. Since Monday half of the rows on the screen are empty.

| On the screen | Old name | New name |
|---|---|---|
| `wagon` | `wagon` | `wagon_no` |
| `late` | `delay_min` | `late_min` |
| `loaded` | `loaded` | `is_loaded` |

**Write `read_wagon(record)`.** It gets one record of the feed as a dict and returns a dict with four keys: `wagon`, `late`, `loaded` and `old`.

- For each of the three fields take the value under the **new** name. Only if it is not there, take the value under the old name.
- A value of `null` (`None` in Python) counts as not there. `0` and `false` are real values.
- If neither name has a value, the field is `None`.
- Some zones send both names in one record, and the two values may differ. The new name wins.
- `old` is the list of the old names whose value you used. The plant watches it to see when the old names are no longer needed.

Other fields in a record do not matter.
