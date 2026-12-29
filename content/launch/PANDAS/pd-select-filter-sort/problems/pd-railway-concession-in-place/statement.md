Update the fare and mark columns of a ticket table in place.

`tickets` has the columns `age`, `fare` and `mark`. Every `mark` starts as `-`.

Two rules are applied, and **both look at the fare as it was before any change**:

1. A passenger with `age` of `60` or more pays `off` rupees less. The fare never goes below `0`.
2. A ticket whose old fare is `limit` or more gets the mark `CHECK`.

**Write `revise_tickets(tickets, off, limit)`.** **Change the table `tickets` itself. Return nothing:** the program prints the same table after your call.
