A chain of cold storages sends its stock to the mandi portal every night, so that traders can see which lots are for sale. Farida, who runs the chain, gets phone calls in the morning: "My potatoes are not on the portal." The program only says `done`. She wants one honest message.

**Write `night_report(read, answers)`.** `read` is the list of lot numbers that were read from the storage tonight, each once. `answers` is what the portal said, in order. Each answer has `lot` and `did`: `"added"`, `"updated"`, `"same"` or `"refused"`. A refused one can have `why`.

- When a call was repeated, the portal answered twice for one lot. **Only the last answer for a lot counts.**
- An answer for a lot that is not in `read` belongs to another night. Leave it out.
- A lot of `read` with no answer at all is **unanswered**.

Return a dict with:

- `read`, `added`, `updated`, `same`, `refused`, `unanswered`: how many lots. The last five always add up to `read`.
- `reasons`: one list `[why, how many, lots]` for each reason among the refused lots. `lots` holds the first 3 such lots, in the order of `read`. The most frequent reason comes first; equal counts go by the text of the reason, in Python's normal string order. A `why` that is missing, `null` or `""` counts as `"no reason given"`.
- `verdict`: the first of these that is true: `"nothing read"` when `read` is empty; `"stopped"` when no lot was added, updated or the same; `"look"` when a lot was refused or unanswered; `"good"`.
