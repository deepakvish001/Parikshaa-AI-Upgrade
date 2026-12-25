A cricket league runs a raffle. A fan can buy any number of tickets, one at a time. The tickets sit in a row of places `0, 1, 2, ...` with no gaps.

- `buy(fan)`: a new ticket of this fan is put at the **end** of the row. Return how many tickets the fan holds now.
- `refund(fan)`: if the fan holds no ticket, return `0`. Otherwise cancel the ticket that this fan **bought most recently** among those he still holds, wherever it sits now. The ticket at the **end** of the row moves into the empty place (if the cancelled ticket was at the end, nothing moves). Return `1`.
- `draw(r)`: return the fan who owns the ticket at place `r % size`, where `size` is the number of tickets. The ticket stays. Return `-1` if there are no tickets.

A fan with more tickets fills more places, so he is more likely to win. The random number `r` is given to you.

**Write the class `FanRaffle`** with an empty constructor and these three methods, each in O(1) average time. In C the names are `raffle_new`, `raffle_buy`, `raffle_refund` and `raffle_draw`.
