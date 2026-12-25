Pilot ka roster din `1 … D` ka hai. Har din teen me se ek tarah ka hai: `0` rest, `1` day duty ya `2` night duty. Din `1` se pehle wala din rest tha.

Roster **valid** hai agar:

- lagataar `A` se zyada duty days (kind 1 ya 2) kabhi na hon;
- night duty ke theek agle din day duty na aaye;
- `m` fixed dinon me se har din `x_j` ka kind diya hua `t_j` ho.

**Valid rosters ki ginti batao, aur saare valid rosters me milakar night duties ki total ginti bhi.** Dono modulo `998244353` print karo.

Function `nightTotals(D, A, fixed)` likho (Python aur C me: `night_totals`) jo ye do numbers lautaye.
