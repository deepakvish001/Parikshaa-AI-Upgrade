A drama troupe has offers to stage `n` plays. Play `i` pays `fee[i]`. There are `m` props, such as a throne or a chariot.

The list of needs has `k` entries `(i, j, h)`: play `i` needs prop `j`. For that play the troupe can hire it for `h`. Or it can buy prop `j` once for `price[j]`, and then use it in every play without paying hire.

The troupe may accept any set of the offers, also none. It must get every prop that each accepted play needs.

**Find the largest possible profit:** the fees of the accepted plays minus all money spent on buying and hiring.

Write the function `bestProfit(fee, price, needs)` (in Python and C: `best_profit`) that returns it.
