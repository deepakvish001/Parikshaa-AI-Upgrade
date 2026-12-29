**Find the largest total number of camels that can go, within the water limit of every oasis.** There are `n` oases in a tree rooted at oasis `1`: from every other oasis `v` one road goes on to oasis `p_v`.

There are `m` caravans. Caravan `i` starts at `s_i`, follows the roads towards `1` and stops at `e_i` on the way (it may equal `s_i`). It owns `g_i` camels. Every camel that goes drinks at every oasis of its trip, **the first and last included**.

Oasis `v` has water for at most `c_v` camels in all, counting every caravan that visits it. Each caravan may leave any number of camels at home.

Write `mostCamels(n, parent, cap, m, start, stop, size)` (in Python and C: `most_camels`) that returns this number.
