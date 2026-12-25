At Itarsi junction the parcel clerk stacks `n` identical sacks into **piles**. The piles stand in no order, so only their sizes matter: piles `3, 1` and piles `1, 3` are the same arrangement. The station master has one rule: **no pile size may be used more than `r` times**.

An arrangement like this is a way of writing `n` as a sum of positive whole numbers, where order does not matter. Such a way is called a **partition** of `n`.

The clerk asks `t` questions. **For each question `(n, r)`, count the allowed arrangements, modulo `1000000007`.**

Write the function `sackPiles(queries)` (in Python and C: `sack_piles`) that returns one answer for each question, in order.
