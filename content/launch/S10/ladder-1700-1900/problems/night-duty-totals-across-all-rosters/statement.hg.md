`D` din ke valid rosters gino, aur un sab me kul kitni night duties hain.

Roster din `1 … D` ka hai. Har din `0` rest, `1` day duty ya `2` night duty hai. Din `1` se pehle wala din rest hai.

Roster **valid** hai agar:

- lagaatar `A` se zyada duty din (kind 1 ya 2) kabhi na hon;
- night duty ke theek agle din day duty kabhi na aaye;
- `m` fixed dino `x_j` me se har ek ka kind wahi `t_j` ho.

**Valid rosters ki ginti, aur saare valid rosters me milakar night duties ki total ginti,** dono modulo `998244353` lautao.

Function `nightTotals(D, A, fixed)` likho (Python aur C me: `night_totals`) jo ye do numbers lautaye.
