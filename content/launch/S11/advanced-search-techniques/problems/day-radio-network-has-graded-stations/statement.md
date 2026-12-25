There are `n` police stations, and station `i` has grade `h_i`. Radio links are set up one per day: on day `d` (days `1` to `m`) stations `u_d` and `v_d` are linked. Stations joined directly or through other stations form one **network**.

A request is `u lo hi k`: **what is the first day at whose end the network of station `u` has at least `k` stations with grade from `lo` to `hi`?** Station `u` counts too. Answer `0` if this is true before any link, and `-1` if it is never true. Requests are independent.

Write the function `firstDays(h, links, requests)` (in Python and C: `first_days`) that returns the answers.
