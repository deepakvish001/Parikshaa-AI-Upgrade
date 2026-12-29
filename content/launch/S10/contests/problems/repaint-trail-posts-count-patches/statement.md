Repaint ranges of posts and count colour patches.

`n` posts are in a line, each painted `R`, `G` or `B`. A **patch** is a longest run of neighbouring posts of the same colour.

You get `q` orders, in order:

- `1 l r abc`: in posts `l..r`, every red post becomes colour `a`, every green post colour `b`, and every blue post colour `c`, all at the same time, using old colours. The three letters may repeat: `RRB` turns green posts red and keeps red and blue ones.
- `2 l r`: how many patches are there if you look **only** at posts `l..r`?

**Answer every order of the second kind.**

Write the function `paintPatches(n, posts, orders)` (in Python and C: `paint_patches`) that returns the answers in order.
