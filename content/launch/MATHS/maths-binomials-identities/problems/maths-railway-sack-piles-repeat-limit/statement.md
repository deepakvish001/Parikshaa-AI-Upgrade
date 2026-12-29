**For each question `(n, r)`, count the ways to split `n` identical sacks into piles so that no pile size is used more than `r` times**, modulo `1000000007`.

The piles stand in no order, so only their sizes matter: piles `3, 1` and piles `1, 3` are the same arrangement. So each arrangement is a way of writing `n` as a sum of positive whole numbers where order does not matter, called a **partition** of `n`.

There are `t` questions. Write the function `sackPiles(queries)` (in Python and C: `sack_piles`) that returns one answer for each question, in order.
