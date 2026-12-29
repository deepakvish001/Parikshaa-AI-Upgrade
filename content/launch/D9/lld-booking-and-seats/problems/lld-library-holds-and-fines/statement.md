**Write the classes `DailyFine` and `Library`** for a library that lends copies, keeps a line of waiting members for each title, and takes fines.

The interface `FinePolicy` is given: `fine(daysLate)` returns the fine in rupees. The program has a policy of its own. **Ask the policy only when a book is late**, by 1 day or more; otherwise the fine is `0`.

- `DailyFine(perDay, cap)`: `perDay` for each day, never more than `cap`.
- `Library(policy, loanDays, limit)`. Several may be open at once, each with its own books and debts.
  - `addCopies(title, count)`: brings `count` more copies.
  - `borrow(member, title, day)` returns the first word that fits:
    - `unknown`: no copy of this title was ever added
    - `has`: the member has a copy of it now
    - `owes`: the member owes money
    - `limit`: the member already has `limit` books
    - `none`: no copy is kept for this member and none is on the shelf
    - `ok`: the member gets the kept copy, otherwise one from the shelf. It is due on `day + loanDays`.
  - `hold(member, title)`: puts the member at the end of the title's line and returns the place, from `1`. Returns `0` for an unknown title, a member who has the title, already waits or has a copy kept, or when a copy is on the shelf.
  - `giveBack(member, title, day)`: returns the fine and adds it to the member's debt; `-1` if the member does not have the title.
  - `dropHold(member, title)`: gives up the place in line or the kept copy. False if there is neither.
  - `pay(member, amount)`: returns what is still owed, never below `0`. Money over the debt is not kept.
  - `waiting(title)`, `kept(title)`: the members in line, and those with a copy kept, first come first. Empty for an unknown title. The caller may change these lists.

**Every copy that becomes free**, new, given back or given up, is kept for the first in line, who then leaves the line. With nobody in line it goes on the shelf.

In Python: `days_late`, `add_copies`, `give_back`, `drop_hold`.
