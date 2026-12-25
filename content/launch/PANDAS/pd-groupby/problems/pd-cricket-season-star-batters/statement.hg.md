Ek cricket league har innings ki ek row rakhti hai: `season`, `team`, `player`, `runs`. Ek season mein player ki kai rows hoti hain. Player doosre season mein doosri team se, ya season ke beech mein team badal kar bhi khel sakta hai.

Ek **squad** matlab ek season mein ek team. Uska total uske saare runs ka sum hai.

**`star_batters(df, T, k)` likho.**

1. Sirf wo squads rakho jinka total kam se kam `T` ho.
2. Har bache squad mein players ko **us squad ke liye** banaye runs se rank karo, bada pehle; barabar runs par naam badhte order mein. Pehle `k` lo (kam hon to sab).
3. Har ek ka `share`: uske runs, **poore** squad total ka kitna percentage hain.

Columns `season`, `team`, `player`, `runs`, `share` wala DataFrame return karo, order season, phir team, phir rank.
