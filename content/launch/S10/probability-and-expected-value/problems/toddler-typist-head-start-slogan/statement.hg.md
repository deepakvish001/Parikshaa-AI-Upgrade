Typed text `t` ke har prefix ke liye word `w` aane tak ke aur random hits ki expected ginti nikaalo.

Keyboard me `k` keys hain, pehle `k` letters `a`, `b`, ... Har hit independent hai. Letter number `j` `c[j] / C` probability se aata hai, jahan `C` saare weights `c` ka sum hai.

Intezaar `w` ke `len(w)` lagaatar hits me aane ka hai.

**`0` se `t` ki length tak har `i` ke liye, `t` ke pehle `i` letters ke baad `w` pehli baar aane tak ke expected hits do.** Agar `w` un `i` letters me aa chuka hai, to `0`.

Har jawab fraction `P/Q` hai. `P · Q⁻¹ mod 1000000007` print karo.

Function `moreKeys(weights, w, t)` likho (Python aur C me: `more_keys`) jo `len(t) + 1` numbers lautaye.
