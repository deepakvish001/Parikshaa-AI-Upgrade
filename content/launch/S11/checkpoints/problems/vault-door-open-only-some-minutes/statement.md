For each question, decide whether she can be in room `t` at a minute `x` that leaves remainder `r` when divided by `p`.

- A building has `n` rooms and `m` **one-way** passages. From every room there is some way to every other room.
- She starts in room `1` at minute `0`. **Every minute she must walk exactly one passage**; she cannot wait.
- She may use rooms and passages as often as she likes.
- A question is `(t, p, r)`. Each of the `q` questions is on its own.

Write the function `canArrive(n, passages, questions)` (in Python and C: `can_arrive`). **Return a string with one character per question, in order: `1` for yes, `0` for no.**
