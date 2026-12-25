A bank wants to know everything that happens to an account object.

**Write `watched(account, log)`.** It returns a view of `account` that works like the account itself, and pushes one string into the array `log` for every action on the view:

- reading `name`: `get name`
- writing `value` to `name`: `set name value ok`, or `set name value no` if the account refuses the write
- deleting `name`: `del name ok`, or `del name no` if the account refuses
- asking `name in view`: `has name yes` or `has name no`

The method `account.deposit(x)` uses `this` to read and change `balance` and `visits`. When it is called on the view, those reads and writes are actions on the view too and must be logged. Some fields of the account are locked: they refuse a write or a delete.
