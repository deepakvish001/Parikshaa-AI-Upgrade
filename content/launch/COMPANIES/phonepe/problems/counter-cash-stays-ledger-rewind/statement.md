A ledger holds accounts `1` to `n`, all starting at `0` rupees. **Run the commands in order and print one line for each.** The starter reads them and calls your class `Ledger`. **A rewind never takes back cash**; it undoes only transfers and reversals.

- `CASH a x`: `x` rupees of cash go into account `a`. Print the new balance of `a`.
- `SEND a b x`: move `x` rupees from `a` to `b`. If `a = b`, print `ERROR same_account`. Else, if `a` has less than `x`, print `ERROR low_balance`. Else print `OK id`, where `id` is `1, 2, 3, ...` for successful transfers only.
- `REVERSE id`: move that transfer's money back from receiver to sender. If there is no such transfer, or it is already reversed, or a rewind has undone it, print `ERROR no_transfer`. Else, if the receiver has less than the amount, print `ERROR low_balance`. Else print `OK`.
- `MARK name`: put a mark here and print `OK`. A name may be used again; all marks of the same name are kept.
- `BACK name`: take the **latest** mark with this name. Undo every successful `SEND` and `REVERSE` made after it that is not already undone: a transfer sent after the mark no longer exists, and one reversed after the mark counts as not reversed. Marks put after this one disappear; this mark **stays**. Print `OK c`, where `c` is how many sends and reversals were undone. If no mark has this name, print `ERROR no_mark`.
- `DROP name`: remove the latest mark with this name and all marks put after it. Money does not change. Print `OK` or `ERROR no_mark`. An older mark of the same name can be used again.
- `BALANCE a`: print the balance of `a`.
- `RICH`: print the account with the largest balance and that balance. Among equals, the smallest number.

Ids of undone transfers are never given again.
