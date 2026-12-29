Count for each field how often an AI reader was right, wrong, found nothing or made something up.

The reader fills a form from drivers' resumes for a recruitment desk. The desk asks which field it must still check by hand.

**Write `field_report(fields, resumes)`.**

- `fields`: the names to score. Ignore all other fields.
- `resumes`: dicts with `key` (what a person found, a dict) and `read` (what the reader found, a dict, or `None` when it gave up).

A field holds **nothing** when it is not in the dict, is `None` or is `""`. If `read` itself is `None`, all its fields hold nothing. Everything else is a value, also `0` and `False`.

Two values are the same only when JSON writes them the same way: `5` and `"5"` differ, and so do `1` and `true`.

| `key` holds | `read` holds | Counts as |
|---|---|---|
| a value | the same value | `right` |
| a value | another value | `wrong` |
| a value | nothing | `missing` |
| nothing | a value | `invented` |
| nothing | nothing | not counted |

**Return a dict** with:

- `fields`: for every name in `fields`, a dict with the four counts.
- `check_first`: the name with the most `wrong`, `missing` and `invented` together; on a tie the first in `fields`. `None` if that number is `0`.
