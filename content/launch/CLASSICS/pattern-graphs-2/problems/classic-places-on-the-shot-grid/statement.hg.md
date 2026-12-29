`k` actors (number `1` se `k`) ko `k` rows aur `k` columns wale grid me aise rakho ki har ordering niyam poora ho. Row 1 sabse upar hai aur column 1 sabse left.

Niyamon ki do list hain:

- **above** niyam `a b`: actor `a` ki row, actor `b` ki row se strictly upar ho;
- **left** niyam `a b`: actor `a` ka column, actor `b` ke column se strictly left ho.

**Grid aise bharo ki har actor theek ek cell me ho, kisi cell me do actor na hon, aur saare niyam poore hon.** Khali cell `0` likha jaata hai. Do actors ek row ya ek column me ho sakte hain agar koi niyam mana na kare. Agar koi bhi grid niyam poore nahi kar sakta, to ye batao.

Function `placeActors(k, above, left)` likho (Python aur C me: `place_actors`).
