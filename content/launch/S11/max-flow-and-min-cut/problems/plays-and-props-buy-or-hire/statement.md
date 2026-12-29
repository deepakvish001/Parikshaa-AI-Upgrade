There are offers to stage `n` plays, play `i` paying `fee[i]`, and there are `m` props. **Find the largest possible profit:** the fees of the accepted plays minus all money spent on buying and hiring.

- The list of needs has `k` entries `(i, j, h)`: play `i` needs prop `j`. For that play it can be hired for `h`.
- Or prop `j` can be bought once for `price[j]`, and then used in every play without paying hire.
- Any set of the offers may be accepted, also none. Every accepted play must get each prop it needs.

Write the function `bestProfit(fee, price, needs)` (in Python and C: `best_profit`) that returns it.
