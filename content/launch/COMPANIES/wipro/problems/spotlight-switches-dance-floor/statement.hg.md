Floor me `r` rows aur `c` columns ki tiles hain, har ek ke neeche lamp on (`1`) ya off (`0`). Spotlight row `sr`, column `sc` se shuru hokar theek `t` moves **tirchha** chalti hai. **`t` moves ke baad kitne lamps on hain, aur spotlight kis row aur column par hai?** Rows aur columns `1` se.

Direction `way` do letters ki hai: upar (`N`, chhote row number) ya neeche (`S`), phir left (`W`, chhote column number) ya right (`E`). Har move se pehle:

- direction me ek aur row floor ke bahar ho to `N` aur `S` badlo;
- ek aur column bahar ho to `W` aur `E` badlo.

Phir ek row aur ek column chalti hai. **Jab bhi kisi tile par pahunche, us ka lamp badal jaata hai.** Shuru me starting tile ka lamp nahi badalta.

Function `spotWalk(r, c, floor, sr, sc, way, t)` likho (Python aur C me: `spot_walk`) jo ye teen numbers lautaye.
