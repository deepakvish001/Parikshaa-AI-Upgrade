Find the booked letters with no receipt, and the receipts that match no booking. A letter is named by **two** things together: its post office code and its number there. Different offices use the same numbers.

- `booked` is a DataFrame with columns `office`, `number`, `sender`; no (`office`, `number`) pair appears twice in it.
- `receipts` is a DataFrame with columns `office`, `number`. The same receipt may appear more than once.

**Write `unmatched_letters(booked, receipts)`** that **returns two DataFrames**:

- `pending`: the rows of `booked` that have no receipt, with columns `office`, `number`, `sender`, in the order of `booked`;
- `strays`: the (`office`, `number`) pairs that have a receipt but were never booked, **each pair once**, ordered by `office` and then by `number`.
