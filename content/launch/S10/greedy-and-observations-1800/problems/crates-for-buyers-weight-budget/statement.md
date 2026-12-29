Find the largest number of buyers who can each get a crate that suits them.

There are `n` crates; crate `i` weighs `w[i]` kg and costs `p[i]` rupees. There are `m` buyers; buyer `j` takes a crate only if it weighs **at least `need[j]`** kg and costs **at most `money[j]`** rupees.

Each buyer takes at most one crate, and each crate goes to at most one buyer. You decide who gets what.

**Return that largest number.**

Write the function `maxServed(w, p, need, money)` (in Python and C: `max_served`).
