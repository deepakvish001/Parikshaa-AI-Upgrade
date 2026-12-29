**Write `fit_rows(rows, start, limit)`: return as many rows of a long list as fit into one reply to the model.**

A hotel's tool sent every room still to be cleaned, with long notes, and the chat ran over the model's limit. A quick fix cut the text after 4,000 characters, in the middle of a row, and the model then named a wrong number of rooms.

`rows` is the whole list, each row a dict with an `"id"`. Your part begins at index `start`. `size(reply)` is given: it counts the characters of the whole reply as JSON, with all names and brackets.

1. First shorten the texts: every text in a row with **more than 40** characters becomes its first 39 characters and then `…` (one character). Do not change the rows that you were given.
2. Take as many rows as fit, in order from `start`, always whole rows. The whole reply must keep `size(reply) <= limit`.
3. If not even the first row fits, put `{"id": its id, "cut": True}` in its place, take no other row, and set `"next"` as usual.

**Return this dict:**

`{"rows": [...], "total": the number of all rows, "next": ...}`

`"next"` is the index of the first row after the part, or `None` if nothing is left.
