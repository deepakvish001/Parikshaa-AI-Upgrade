The district wrestling draw has exactly `N = 2^n` wrestlers, ranked `1` to `N`. In a bout the wrestler with the smaller rank number always wins.

The draw is a knockout. The wrestlers are placed in `N` spots in a random order, all orders equally likely. Spot 1 fights spot 2, spot 3 fights spot 4, and so on. The winners stay in the same order and are paired again in the same way, until one champion is left. A loser goes home.

An akhara has all the wrestlers with ranks from `l` to `r`. **Find the expected number of bouts its wrestlers fight, added over all of them.** A bout between two wrestlers of the akhara counts twice, once for each. The answer is a fraction `P/Q`; give `P · Q^(-1)` modulo `998244353`.

You get `q` such pairs. Write the function `expectedBouts(n, q, l, r)` (in Python and C: `expected_bouts`) that returns the `q` answers. In C, write them into `out`.
