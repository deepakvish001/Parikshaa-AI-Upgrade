A merchant has `n` jars of oil at the oasis market. Jar `i` holds exactly `a_i` spoons of oil.

He sends the jars away with two caravans. Every jar goes with one of them, and each caravan gets **at least one jar**. Jar 1 always goes with the first caravan. Each caravan also gets one ladle, and the size of a ladle is a whole number of spoons. A ladle is right for a caravan if it can empty every jar of that caravan in full ladles, with nothing left in any jar.

The size `g` of the first ladle is not fixed yet. It can be any size that empties jar 1 in full ladles. For one such `g`, the merchant splits the jars so that `g` is right for the first caravan and the right ladle of the second caravan is as large as possible. Call the size of this second ladle `F(g)`.

**Add up `F(g)` over all possible sizes `g`, and print the sum modulo `998244353`.** Only the sum is taken modulo: each `F(g)` is the true largest size.

Write the function `bestLadles(n, a)` (in Python and C: `best_ladles`) that returns this number.
