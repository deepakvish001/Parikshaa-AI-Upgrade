From the search results, return the texts that hold for this caller, on this day, in the best language.

A helpline's search finds the right topic, but last year's amount, a rule of another district, or the English copy when a Hindi one exists.

Each **row** is one text of one government **order**. An order can have several rows, at most one in a language. A row has:

- `id`, `order`, `scheme`, `lang`, and `score`, the search's points (larger is better);
- `districts`: a list; an **empty** list means the whole state;
- `start` and `end`: the first and the **last** day on which it holds. `null` (`None`) as `end` means that it still holds.

**Write `for_caller(rows, caller, k)`.** `caller` has `scheme`, `district`, `day` and `lang`. Days are written like `2026-07-10`. A row is **allowed** when all of this is true:

1. Its scheme is the caller's, or the caller's `scheme` is `null` (not said yet).
2. Its `districts` is empty or holds the caller's district. If the caller's `district` is `null`, only rows for the whole state are allowed.
3. The caller's `day` lies from `start` to `end`, both included.

Every order with an allowed row is shown **once**:

- **Which row:** its allowed row in the caller's language; if there is none, the one in `en`; if there is none either, the one whose language code comes first in the alphabet.
- **Which place:** by the **best score among its allowed rows**, whichever row is shown; with equal scores the smaller `order` comes first.

**Return the `id`s of the rows shown for the first `k` orders.**
