Count the ways to pay exactly `S` rupees with tokens, modulo `1000000007`.

- There are `n` kinds of token, each with a **different** value.
- You hold **exactly two** tokens of every kind, so use 0, 1 or 2 of each.
- Two ways differ if for some kind the number of tokens used differs.
- The two tokens of a kind look the same, and the order of paying does not matter.

**Return the number of ways modulo `1000000007`** (the remainder after division).

Write the function `payWays(values, amount)` (in Python and C: `pay_ways`) that returns it.
