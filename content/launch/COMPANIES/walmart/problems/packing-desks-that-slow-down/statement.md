A warehouse must pack `m` parcels. It has `n` packing desks, but only `p` power plugs, so **at most `p` desks can be used**. The used desks are chosen once, at minute 0, and they work at the same time.

A desk gets slower with every parcel. At desk `i`, the first parcel takes `t_i` minutes, the second takes `t_i + d_i` minutes, the third `t_i + 2·d_i`, and so on. One desk packs one parcel at a time, and you decide how many parcels each used desk packs.

**Find the smallest number of minutes in which all `m` parcels can be packed.**

Write the function `fastestPacking(p, m, desks)` (in Python and C: `fastest_packing`), where `desks[i]` holds `t_i` and `d_i`.
