A recruitment desk sends drivers to bus and cab companies. A reader fills a small form from each resume: `licence`, `accidents`, `night_shift` and so on. Balwinder, who owns the desk, says: "78 percent tells me nothing. Which field do I still have to check by hand? And does it leave a field empty, or does it make something up?"

**Write `field_report(fields, resumes)`.** `fields` holds the names of the fields to score. Every resume is a dict with `key` (what a person found, a dict) and `read` (what the reader found, a dict, or `None` when it gave up).

A field holds **nothing** when it is not in the dict, or is `None`, or is the empty text `""`. When `read` itself is `None`, all its fields hold nothing. Everything else is a value, also `0` and `False`: a driver with `0` accidents is good news. Two values are the same only when JSON writes them in the same way, so `5` and `"5"` are different, and so are `1` and `true`.

For each resume and each field in `fields` count one of these:

| `key` holds | `read` holds | Counts as |
|---|---|---|
| a value | the same value | `right` |
| a value | another value | `wrong` |
| a value | nothing | `missing` |
| nothing | a value | `invented` |
| nothing | nothing | not counted |

Fields that are not in `fields` are left out of the report.

Return a dict with `fields`, which gives for every name in `fields` a dict with the four counts, and `check_first`, the name with the most `wrong`, `missing` and `invented` together. If several names have the most, take the one that comes first in `fields`. If that number is `0`, `check_first` is `None`.
