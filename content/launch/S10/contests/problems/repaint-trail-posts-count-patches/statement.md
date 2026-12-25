A safari trail has `n` posts in a line. Each post is painted `R`, `G` or `B`. A **patch** is a longest run of neighbouring posts of the same colour.

You get `q` orders, one after another. There are two kinds.

- `1 l r abc`: a painter walks over posts `l..r`. Every red post there becomes colour `a`, every green post becomes colour `b`, and every blue post becomes colour `c`. All posts change at the same time, using their old colours.
- `2 l r`: the guide asks how many patches there are if you look **only** at posts `l..r`.

The three letters `abc` may repeat. For example `RRB` turns green posts red and keeps red and blue posts as they are.

**Answer every order of the second kind.**

Write the function `paintPatches(n, posts, orders)` (in Python and C: `paint_patches`) that returns the answers in order.
