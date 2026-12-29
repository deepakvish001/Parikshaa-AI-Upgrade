**Write `night_report(read, answers)`**: sum up one night's sync in one honest report.

A chain of cold storages sends its stock to the mandi portal every night. In the morning farmers call: "My potatoes are not on the portal." But the program only says `done`.

- `read`: the lot numbers read from the storage tonight, each once.
- `answers`: what the portal said, in order. Each has `lot` and `did`: `"added"`, `"updated"`, `"same"` or `"refused"`. A refused one can have `why`.

The rules:

- The portal can answer twice for one lot. **Only the last answer for a lot counts.**
- Leave out an answer for a lot that is not in `read`.
- A lot of `read` with no answer is **unanswered**.

**Return a dict** with:

- `read`, `added`, `updated`, `same`, `refused`, `unanswered`: how many lots. The last five always add up to `read`.
- `reasons`: one list `[why, how many, lots]` for each reason among the refused lots. `lots` holds the first 3 such lots, in the order of `read`. The most frequent reason comes first; equal counts go by the reason's text, in Python's normal string order. A `why` that is missing, `null` or `""` counts as `"no reason given"`.
- `verdict`: the first of these that is true:
  1. `"nothing read"`: `read` is empty;
  2. `"stopped"`: no lot was added, updated or the same;
  3. `"look"`: a lot was refused or unanswered;
  4. `"good"`: otherwise.
