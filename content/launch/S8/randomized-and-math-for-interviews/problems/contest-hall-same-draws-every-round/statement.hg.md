**Batao ki `rounds` reshuffles ke baad har seat par kaun baitha hai.** Ek line me `n` seats hain, aur shuru me contestant `s` seat `s` par baitha hai. Har round me draws ki wahi list `d_n, d_(n-1), ..., d_2` use hoti hai.

Ek reshuffle seats `i = n, n-1, ..., 2` par isi order me chalta hai. Wo seat `i` aur seat `d_i` par baithe logon ko swap karta hai, jahan `1 ≤ d_i ≤ i`.

Function `seatingAfter(n, draws, rounds)` likho (Python aur C me: `seating_after`) jo seats `1` se `n` tak ke contestants lautaye.
