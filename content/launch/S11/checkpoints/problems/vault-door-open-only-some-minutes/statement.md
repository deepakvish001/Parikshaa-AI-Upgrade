A safe-cracker moves through a building with `n` rooms and `m` **one-way** passages. From every room there is some way to every other room. She starts in room `1` at minute `0`. **Every minute she must walk through exactly one passage**: she cannot wait. She may visit rooms and use passages as often as she likes.

You get `q` questions `(t, p, r)`. The vault door in room `t` can be worked only at a minute `x` whose remainder after division by `p` is `r`. **Can she be in room `t` at such a minute?** Each question is on its own.

Write the function `canArrive(n, passages, questions)` (in Python and C: `can_arrive`) that returns a string with one character for each question, in order: `1` for yes and `0` for no.
