The desert has `n` oases. All roads lead to the big oasis `1`: from every other oasis `v` exactly one road goes on, to oasis `p_v`.

There are `m` caravans. Caravan `i` starts at oasis `s_i`, follows the roads towards oasis `1`, and stops at oasis `e_i`, which is on its way (it can be `s_i` itself). It owns `g_i` camels. Every camel that goes drinks at every oasis of its trip, **the first and the last one too**.

Oasis `v` has water for at most `c_v` camels in all. The caravans travel in one season, so the camels of all caravans that visit `v` count together, whatever the hour.

Before the season starts, each caravan may leave any number of its camels at home. **Find the largest total number of camels that can go.**

Write the function `mostCamels(n, parent, cap, m, start, stop, size)` (in Python and C: `most_camels`) that returns this number.
