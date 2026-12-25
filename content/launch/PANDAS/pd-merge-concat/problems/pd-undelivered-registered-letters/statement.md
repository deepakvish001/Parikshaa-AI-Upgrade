A head post office checks its registered letters. A letter is named by **two** things together: the code of the post office that booked it and its number there. Different offices use the same numbers.

The DataFrame `booked` has columns `office`, `number`, `sender`; no (`office`, `number`) pair appears twice in it. The DataFrame `receipts` has columns `office`, `number`: a signed receipt that came back. The same receipt may be scanned more than once.

**Write `unmatched_letters(booked, receipts)`** that returns two DataFrames:

- `pending`: the rows of `booked` that have no receipt, with columns `office`, `number`, `sender`, in the order of `booked`;
- `strays`: the (`office`, `number`) pairs that have a receipt but were never booked, **each pair once**, ordered by `office` and then by `number`.
