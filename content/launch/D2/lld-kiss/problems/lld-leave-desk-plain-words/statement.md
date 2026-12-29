**Rewrite the class `LeaveDesk` so that it gives the reason for a no and lets the manager answer.** The starter holds the working code for the old rules, packed into bit tricks. One desk serves one person.

- `LeaveDesk(balance)`: the person has `balance` days of leave.
- `ask(kind, days, notice)`: the person asks for `days` days, `notice` days before they begin. The rules are checked in this order, and the first that fits gives the word returned:
  1. `balance`: `days` is more than the days left.
  2. `notice`: too few days of notice. `casual` needs at least 2, `sick` 0, `earned` 7, and the new kind `study` 20.
  3. `manager`: `days` is more than 3. The request waits for the manager, and no days are taken yet.
  4. `approved`: the days are taken at once.
- `settle(agreed)`: **new**. The manager answers the waiting request that was asked first, and it stops waiting in every case. Returns:
  - `none` when nothing waits;
  - `refused` when `agreed` is false;
  - `balance` when `agreed` is true but by now the days are more than the days left; nothing is taken;
  - `approved` otherwise; the days are taken.
- `left()`: **new**. Returns the days left. Waiting requests do not lower it.

The old code answered `no` for the first two rules. The word `no` is not used any more.

The method names are the same in Python.
