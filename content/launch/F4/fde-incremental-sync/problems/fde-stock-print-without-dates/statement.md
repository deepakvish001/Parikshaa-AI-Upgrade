The oldest storage of the chain has a machine from the last century. Every night it writes out its **whole** stock, and nothing in it says when a lot was changed. The mandi portal takes money for every lot you send, so Joseph, who pays the bill, wants to send only the lots that are new or different.

You have a small notebook. It holds one text for each lot, and **a text can have at most 64 characters**. A row of the stock is longer than that.

**Write `lots_to_send(rows, fields, notebook)`.** It is called once a night. Return the lot numbers to send, in the order of `rows`, and bring `notebook` up to date for the next night.

- `rows` is a list of dicts. Each has `lot`; no lot stands twice in one night.
- `fields` names the fields that the portal shows. **Only these count.** The other fields, such as `printed_at`, are different every night and mean nothing.
- `notebook` is a dict from lot number to your text, empty before the first night. What you write into it, you get back the next night.

Two rows of a lot are the same when every field of `fields` has the same value:

- A field that is missing and a field that is `null` are the same. `""` is not the same as `null`.
- The machine writes the fields of a row in any order. The order means nothing.
- The number `12` and the text `"12"` are different values. Texts are compared letter by letter.

A lot that is not in tonight's rows is not sent, and its text stays in the notebook as it is.
