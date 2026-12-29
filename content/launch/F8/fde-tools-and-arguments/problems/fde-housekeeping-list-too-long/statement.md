"Which rooms are still to be cleaned?" On a Sunday the tool gave the model 400 rows with long notes. The chat ran over the model's limit. A quick fix cut the text after 4,000 characters, in the middle of a row, and the model then told the manager that only 31 rooms were left.

**Write `fit_rows(rows, start, limit)`.** `rows` is the whole list, each row a dict with an `"id"`. Return the part that begins at index `start`:

`{"rows": [...], "total": the number of all rows, "next": ...}`

- `"next"` is the index of the first row after the part, so that the model can ask for the rest. If nothing is left, it is `None`.
- The whole reply must fit: `size(reply) <= limit`. The function `size` is given. It counts the characters of the reply as JSON, so the names, brackets and numbers around the rows count too.
- First shorten the texts: every text in a row with **more than 40** characters becomes its first 39 characters and then `…` (one character). Do not change the rows that you were given.
- Then take as many rows as fit, in order from `start`, always whole rows.
- If not even the first row fits, the model must not get stuck: put `{"id": its id, "cut": True}` in its place, take no other row, and set `"next"` as usual.
