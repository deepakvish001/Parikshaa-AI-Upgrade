**Write the class `Cinema`**, which keeps the seats a customer has chosen for a few minutes and sells them when the money arrives.

The interface `Till` is given: `charge(who, amount)` takes `amount` rupees from the customer and returns true, or returns false and takes nothing. The program hands in its own `Till`, which writes down every call.

`Cinema(till, holdFor)` has these methods. `now` is the time in minutes; it never goes back.

- `addShow(show)`: true, or false when that name is already there.
- `addSeats(show, kind, price, count)`: adds `count` seats of a kind, `price` rupees each. The seats of a show are numbered from `1`, and new seats go on after the last one. Returns the number of the first new seat; `0`, and adds nothing, for an unknown show or a kind that the show already has.
- `hold(show, who, seats, now)`: keeps all the seats in the list `seats` for `who` and returns the hold's number: `1`, `2`, `3` and so on, over all shows. Returns `0`, keeps nothing and uses up no number when the show is unknown or even one seat does not exist or is not free. The program has one list for all its `hold` calls and fills it again each time.
- `pay(number, now)` returns the first word that fits:
  - `unknown`: there is no such hold
  - `paid`: it is paid already
  - `over`: it was released, or its time has run out
  - `declined`: the till said no; the hold stays as it was
  - `ok`: the seats are sold
- `release(number, now)`: gives up a hold. True only when it was neither paid nor `over`.
- `free(show, kind, now)`: the numbers of the free seats of that kind, growing. Empty for an unknown show or kind.

A hold made at minute `t` counts up to minute `t + holdFor - 1`. At minute `t + holdFor` its time has run out and its seats are free.

**The till is asked exactly once in a `pay`, for the price of all the hold's seats, and only when the answer will be `declined` or `ok`.**

In Python: `add_show`, `add_seats`.
