For each question, find the first day on which a branch is connected to at least `need` books.

There are `n` library branches, and branch `i` owns `b_i` books. There are `m` van routes. Route `j` joins branches `u_j` and `v_j`, works in both directions, and **opens on day `t_j`**. Once open, it stays open.

A branch can offer its own books and the books of every branch it can reach through open routes, passing through other branches.

There are `q` questions. Question `x, need` asks: **on which day can branch `x` first offer at least `need` books?** The answer is `0` if its own books are enough, and `-1` if this never happens.

Write the function `firstDays(books, routes, queries)` (in Python and C: `first_days`) that returns the answers in the order of the questions.
