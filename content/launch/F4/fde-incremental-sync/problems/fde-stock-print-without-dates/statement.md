**Write `lots_to_send(rows, fields, notebook)`**: find the lots that are new or different since the last night, and return their numbers.

A cold storage's old machine writes out its **whole** stock every night, without saying when a lot changed. The mandi portal takes money for every lot sent.

The function is called once a night.

- `rows` is a list of dicts. Each has `lot`; no lot stands twice in one night.
- `fields` names the fields that the portal shows. **Only these count.** Others, such as `printed_at`, are different every night.
- `notebook` is a dict from lot number to a text of yours, empty before the first night. What you write into it, you get back the next night. **A text can have at most 64 characters**, and a row is longer than that.

Two rows of a lot are the same when every field of `fields` has the same value:

- A missing field and a `null` field are the same. `""` is not the same as `null`.
- The order of the fields in a row means nothing.
- The number `12` and the text `"12"` are different. Texts are compared letter by letter.

A lot that is not in tonight's rows is not sent, and its text stays in the notebook.

**Return the lot numbers to send**, in the order of `rows`, and bring `notebook` up to date for the next night.
