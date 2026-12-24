A hospital pharmacy keeps the quantity of each medicine it stocks. The pharmacist often tries out changes: she opens a **trial**, edits, and then either keeps the edits or cancels them. A trial can be opened inside another trial.

**Build the class `StockRegister`.**

- `set(med, qty)` writes the quantity of medicine `med`.
- `remove(med)` strikes medicine `med` off the register (nothing happens if it is not there).
- `get(med)` returns its quantity, or `-1` if it is not in the register.
- `stocked()` returns how many medicines are in the register.
- `begin()` opens a new trial.
- `rollback()` cancels the **latest open** trial: the register becomes exactly what it was at its `begin`.
- `commit()` closes the latest open trial and keeps its changes. They now belong to the trial around it, so a later rollback of that one still cancels them.

`rollback` and `commit` return `1`, or `0` if no trial is open. `set`, `remove` and `begin` return nothing. The program prints what the other operations return.

In C the functions are `reg_set`, `reg_remove`, `reg_get`, `reg_stocked`, `reg_begin`, `reg_rollback`, `reg_commit`.
