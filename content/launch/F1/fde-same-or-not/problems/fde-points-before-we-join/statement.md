Matching on one field was not good enough for the eye-camp charity: a camp volunteer had written **his own** phone for 60 patients. The charity's doctor suggests points: every field that agrees speaks for a match, every field that differs speaks against it. Clear cases are joined by the program, doubtful ones go to a person.

**Write `score_patient(patient, shop, rules)`.** The `patient` and every customer in `shop` are dicts with an `id` and cleaned fields; a missing value is `None`. `rules` holds:

- `points`: for each field to compare, a pair `[agree, differ]`, for example `{"phone": [50, -10]}`;
- `common`: a whole number, see below;
- `same_at` and `ask_at`: the two limits, `ask_at <= same_at`.

The score of a customer is the sum over the fields in `points`:

- a value is missing on either side: `0`;
- the values are different: `differ`;
- the values are equal: `agree`. But if **more than** `common` customers in `shop` have this value in this field, it proves nothing: `0`.

Then decide:

- **exactly one** customer has `same_at` points or more: the verdict is `"same"`, and `ids` holds this customer's id;
- otherwise, at least one customer has `ask_at` points or more: `"ask"`, and `ids` holds **all** customers with `ask_at` or more, highest score first, equal scores in the order of `shop`;
- otherwise: `"new"`, and `ids` is empty.

Return a dict with `verdict`, `ids` and `best`, the highest score of all customers.
