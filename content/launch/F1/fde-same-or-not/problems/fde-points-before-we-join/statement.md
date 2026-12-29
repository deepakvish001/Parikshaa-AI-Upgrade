**Write `score_patient(patient, shop, rules)`**: give every shop customer points for matching the patient, and decide: same, ask or new.

For an eye-camp charity one field was not enough: a volunteer had written **his own** phone for 60 patients. Clear cases are joined by the program, doubtful ones go to a person.

`patient` and each customer in `shop` are dicts with an `id` and cleaned fields; a missing value is `None`. `rules` holds:

- `points`: for each field to compare a pair `[agree, differ]`, such as `{"phone": [50, -10]}`;
- `common`: a whole number, used below;
- `same_at` and `ask_at`: two limits, `ask_at <= same_at`.

A customer's score is the sum over the fields in `points`:

- a value is missing on either side: `0`;
- the values differ: `differ`;
- the values are equal: `agree`. But if **more than** `common` customers in `shop` have this value in this field, it proves nothing: `0`.

Then decide:

1. **Exactly one** customer has `same_at` points or more: `"same"`, and `ids` holds that one id.
2. Otherwise at least one has `ask_at` or more: `"ask"`, and `ids` holds **all** of these, highest score first, equal scores in `shop` order.
3. Otherwise `"new"`, and `ids` is empty.

**Return a dict** with `verdict`, `ids` and `best`, the highest score of all customers.
