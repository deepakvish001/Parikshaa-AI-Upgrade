**Band ring wali cable ke holes aur cable ka sabse kam total kharcha batao.** Shaft me `n` panels gol ghere me: `1`, `2`, aise, aur panel `n` ke baad panel `1`. Har panel me heights `1, 2, ..., m` par drill ho sakta hai; panel `i` me height `h` ka hole `cost[i][h]`.

Cable ko **har panel me theek ek hole** chahiye. Seam `i` panels `i` aur `i + 1` ke beech, seam `n`, `n` aur `1` ke beech. Seam `i` ke dono taraf holes heights `x` aur `y` par hon to wahan cable `bend[i] · |x - y|`.

`cheapestRing(n, m, bend, cost)` likho (Python aur C me: `cheapest_ring`) jo ye number lautaye.
