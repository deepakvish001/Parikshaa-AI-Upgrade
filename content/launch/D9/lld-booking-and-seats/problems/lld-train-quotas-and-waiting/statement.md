**Write the class `Train`**, which sells seats by quota, keeps a waiting list for each quota, and gives every freed seat to the person whose turn it is.

Two interfaces are given, and the program has the classes for them:

- `QuotaRule.allows(age, woman)`: may this person book in the quota?
- `Notice.movedUp(ticket, seat)`: call it once for every waiting ticket that gets a seat, when it gets it. Do not call it for a ticket that has a seat from the start.

The class:

- `Train(notice)`: a train without seats.
- `addQuota(name, seats, longest, rule)`: the quota gets the next `seats` seat numbers of the train, which are counted from 1. `longest` is how many tickets may wait in it. Returns false, and changes nothing, when the name is known or the chart is made.
- `book(quota, age, woman)`: returns the ticket's number: 1, 2, 3, … The ticket gets the lowest free seat of the quota or, when all are taken, the last place in its waiting list. It returns `0`, and uses up no number, when the quota is unknown, its rule says no, the waiting list is full, or the chart is made.
- `cancel(ticket)`: returns false for an unknown or cancelled ticket. A freed seat goes at once to the first ticket waiting in the same quota. When a waiting ticket is cancelled, those behind it move one place forward.
- `makeChart()`: returns false the second time. **Now the quotas end.** All waiting lists become one, in the order of the ticket numbers, and all free seats go to it, the lowest seat to the first ticket. From now on every freed seat goes to the first of this one list. Nobody's rule is asked again.
- `status(ticket)`: `seat 4`, or `waiting 2` (the place in its list now, the first is 1), or `cancelled`, or `unknown`.
- `seats()`: a new list with the ticket on seat 1, 2, 3, …, `0` for a free seat. The program changes this list; the train must not notice.

In Python the methods are `moved_up`, `add_quota` and `make_chart`.
