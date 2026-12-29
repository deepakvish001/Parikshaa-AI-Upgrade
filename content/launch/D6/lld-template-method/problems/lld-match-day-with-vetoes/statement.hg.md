**Base class `MatchDay` aur uski kism `LeagueDay` aur `KnockoutDay` likho**: match fixed steps se guzarta hai, aur teen jagah kism mana kar sakti hai.

`Table` class di hui hai: `add(team, points)` team ko points deta hai.

`MatchDay(table)` ka method `play(home, away, goals)` hai. `goals` mein match ke har part ke do numbers hain: home ke goals, phir away ke. Wo aise chalta hai:

1. `mayStart(home, away)` poocho. False par result `called-off` hai.
2. **Har** part se pehle, pehle part se bhi, `mayGoOn(part, homeGoals, awayGoals)` poocho: part ka number, 1 se, aur **ab tak** ke goals. False par result `abandoned` hai. Warna is part ke goals jodo.
3. Aakhri part ke baad poore score ke saath `accepts(homeGoals, awayGoals)` poocho. False par result `replay` hai.
4. Points ab hi do: jeetne wale ko `winPoints()` aur haarne wale ko kuch nahi, ya barabar goals par har team ko 1. Result `<homeGoals>-<awayGoals>` hai.

Ek baar mana hone ke baad aur kuch nahi poochha jaata aur points nahi milte. Result jo bhi ho, `play` ant mein `announce(result)` theek ek baar call karta hai aur result return karta hai.

`winPoints()` khula hai. Baaki hooks ke default hain: teeno sawaal true kehte hain, aur `announce` kuch nahi karta.

- `LeagueDay(table)`: jeet ke 3 points.
- `KnockoutDay(table)`: jeet ka 1 point, aur barabar goals accept nahi hote.

Program dono kism ko apne hooks ke saath extend karta hai.

Python mein methods ke naam `may_start`, `may_go_on` aur `win_points` hain.
