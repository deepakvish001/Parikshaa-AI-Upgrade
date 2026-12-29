You must pack `m` parcels. There are `n` desks but only `p` power plugs, so **at most `p` desks can be used**. **Find the smallest number of minutes in which all `m` parcels can be packed.**

- The used desks are chosen once, at minute 0, and work at the same time.
- At desk `i`, the first parcel takes `t_i` minutes, the second `t_i + d_i`, the third `t_i + 2·d_i`, and so on.
- A desk packs one parcel at a time, and you decide how many parcels each used desk packs.

Write the function `fastestPacking(p, m, desks)` (in Python and C: `fastest_packing`), where `desks[i]` holds `t_i` and `d_i`.
