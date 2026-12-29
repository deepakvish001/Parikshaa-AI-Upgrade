**`star_batters(df, T, k)` likho.** Table me har innings ki ek row hai: `season`, `team`, `player`, `runs`.

**Squad** matlab ek season me ek team, aur uska total uske saare runs ka sum hai.

1. Sirf wo squads rakho jinka total kam se kam `T` ho.
2. Har bache squad me players ko **us squad ke liye** banaye runs se rank karo, bada pehle; barabar par naam badhte order me. Pehle `k` lo (kam hon to sab).
3. Har ek ka `share`: uske runs **poore** squad total ka kitna percentage hain.

Player ki ek season me kai rows hoti hain, aur wo doosre season me ya season ke beech team badal sakta hai.

Columns `season`, `team`, `player`, `runs`, `share` wala DataFrame return karo, order season, phir team, phir rank.
