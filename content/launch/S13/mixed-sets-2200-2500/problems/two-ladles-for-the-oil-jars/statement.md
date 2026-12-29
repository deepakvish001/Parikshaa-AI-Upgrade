**Add up `F(g)` over all possible sizes `g`, and print the sum modulo `998244353`.** There are `n` jars; jar `i` holds exactly `a_i` spoons of oil.

The jars are split between two caravans, each getting **at least one jar**. Jar 1 always goes with the first. Each caravan has one ladle, a whole number of spoons. A ladle is right for a caravan if it empties every jar of that caravan in full ladles, with nothing left.

The first ladle size `g` can be any size that empties jar 1 in full ladles. For one such `g`, split the jars so `g` is right for the first caravan and the right ladle of the second is as large as possible. That second size is `F(g)`.

Only the sum is taken modulo; each `F(g)` is the true largest size.

Write `bestLadles(n, a)` (in Python and C: `best_ladles`) that returns this number.
