Every December, a school in Shillong holds its fete on the football ground. The stalls stand in one long row, and every student walks down the row once, from the first stall to the last. Nobody walks back: the row is one-way, and the teachers on duty make sure of it.

Each student gets a **stamp card**. At every stall where she stops, the stall stamps her card, and the student with the most stamps wins a cycle.

Tara has `m` rupees in her pocket. There are `n` stalls, in the order she meets them. If she stops at stall `i`, her money changes by `a[i]` rupees:

- a negative `a[i]` is something she must **buy** there (a plate of momos, a ring toss, a raffle ticket);
- a positive `a[i]` is a **prize** in cash that she wins there (the quiz stall, the guess-the-weight stall pays out at once);
- `a[i] = 0` is a stall that only stamps the card.

She may walk past any stall without stopping. She can never owe money: after every stop, her money must be **at least 0**. Exactly 0 rupees is fine.

**For each fete, print the largest number of stalls Tara can stop at.**

There are `t` fetes (test cases). Write the function `mostStops(money, gains)` (in Python and C: `most_stops`) that returns this number for one fete. A fete can have up to `10^5` stalls, so trying every set of stalls is far too slow.
