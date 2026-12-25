Ek coding contest me ek line me `n` seats hain. Shuru me contestant `s` seat `s` par baitha hai. Har round se pehle seats ko saved draws ki list `d_n, d_(n-1), ..., d_2` se reshuffle kiya jaata hai.

Ek reshuffle seats `i = n, n-1, ..., 2` par isi order me chalta hai. Wo seat `i` aur seat `d_i` par baithe logon ko swap karta hai, jahan `1 ≤ d_i ≤ i`. Organiser aalsi hai: **har round se pehle wahi draws use hote hain**.

**Batao ki `rounds` reshuffles ke baad har seat par kaun baitha hai.**

Function `seatingAfter(n, draws, rounds)` likho (Python aur C me: `seating_after`) jo seats `1` se `n` tak ke contestants lautaye.
