Ek film set par group shot ke liye floor par square grid bana hai, `k` rows aur `k` columns ka. Row 1 camera frame ke top ke paas hai, aur column 1 left kinare par. `k` actors hain, number `1` se `k` tak.

Director do list me niyam deta hai:

- **above** niyam `a b`: actor `a` ko actor `b` ki row se strictly upar wali row me khada hona hai;
- **left** niyam `a b`: actor `a` ko actor `b` ke column se strictly left wale column me khada hona hai.

**Grid aise bharo ki har actor theek ek cell me ho, kisi cell me do actor na hon, aur saare niyam poore hon.** Khali cell `0` likha jaata hai. Do actors ek row ya ek column me ho sakte hain agar koi niyam mana na kare. Agar koi bhi grid niyam poore nahi kar sakta, to ye batao.

Function `placeActors(k, above, left)` likho (Python aur C me: `place_actors`).
