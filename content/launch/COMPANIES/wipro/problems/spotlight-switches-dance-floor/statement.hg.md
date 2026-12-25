College function ke dance floor me `r` rows aur `c` columns ki glass tiles hain. Har tile ke neeche ek lamp hai, on (`1`) ya off (`0`). Ek spotlight row `sr`, column `sc` wali tile par hai aur **tirchha** (diagonal) chalti hai.

Uski direction `way` do letters ki hai. Pehla letter batata hai upar (`N`, chhote row number ki taraf) ya neeche (`S`). Doosra batata hai left (`W`, chhote column number ki taraf) ya right (`E`).

Spotlight theek `t` moves chalti hai. Har move se pehle:

- agar uski direction me ek aur row floor ke bahar ho, to wo `N` aur `S` badal leti hai;
- agar uski direction me ek aur column floor ke bahar ho, to wo `W` aur `E` badal leti hai.

Phir wo ek row aur ek column chalti hai. **Jab bhi wo kisi tile par pahunchti hai, us tile ka lamp badal jaata hai**, off se on, ya on se off. Shuru me starting tile ka lamp nahi badalta.

**`t` moves ke baad kitne lamps on hain, aur spotlight kis row aur column par hai?** Rows aur columns ki ginti `1` se hai.

Function `spotWalk(r, c, floor, sr, sc, way, t)` likho (Python aur C me: `spot_walk`) jo ye teen numbers lautaye.
