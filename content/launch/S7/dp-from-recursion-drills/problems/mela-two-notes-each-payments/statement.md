At the fair, Tara pays with tokens. There are `n` kinds of token, each with a **different** value, and she holds **exactly two** tokens of every kind.

A game costs `S` rupees. She must pay exactly `S`, and may use 0, 1 or 2 tokens of each kind.

**Count the different ways to pay.** Two ways are different if for some kind the number of tokens used differs. The two tokens of a kind look the same, and the order of paying does not matter. Give the count modulo `1000000007` (the remainder after division).

Write the function `payWays(values, amount)` (in Python and C: `pay_ways`) that returns it.
