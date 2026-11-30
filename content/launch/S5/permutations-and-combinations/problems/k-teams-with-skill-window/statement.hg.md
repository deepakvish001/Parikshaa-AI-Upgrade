Mishra sir Lucknow ke ek school me cricket coach hain. Padosi school ke saath friendly match ke liye dono coaches ek nyaayi niyam par maan gaye: har taraf **theek** `k` khiladi bhejegi, aur unke skill points ka total **kam se kam** `L` aur **zyada se zyada** `R` hona chahiye. Mishra sir ke paas `n` khiladi hain, aur khiladi `i` ke `s_i` skill points hain.

**Theek `k` khiladiyon ki kitni alag teams ka skill total `L` se `R` tak hai?**

- Team me khiladiyon ka kram maayne nahi rakhta: team `k` khiladiyon ka ek set hai.
- Khiladi **alag log** hain, chahe do ke skill points barabar hon. Do teams alag hain agar kam se kam ek khiladi me farak ho.
- `L` ya `R` ke barabar total allowed hai.
- Agar koi team fit nahi hoti, to jawab `0` hai.

Ek recursive function `countTeams(a, pre, start, need, total, low, high)` likho (Python me: `count_teams`; C me: `count_teams(start, need, total, low, high)` jahan `a` aur `pre` global hain) jo **sorted** skills `a` par kaam karta hai, prefix sums `pre[i] = a[0] + … + a[i − 1]` ke saath:

- `a[start..]` se `need` aur khiladi chunne hain, aur `total` ab tak chune khiladiyon ka jod hai;
- base case `need = 0` hai: agar `low ≤ total ≤ high` to 1 gino, warna 0;
- **bahut kam:** agar `need` se kam khiladi bache hain, 0 lautao;
- **bahut kamzor:** agar bache hue `need` sabse tagde khiladi (sorted list ke aakhri `need`) bhi `total` ko `low` tak nahi utha sakte, 0 lautao;
- warna `i` ko `start` se `n − need` tak loop karo aur `a[i]` chuno, par **bahut tagda:** jaise hi `i` se aage ke `need` sabse kamzor khiladi (`a[i] … a[i + need − 1]`) bhi total ko `high` ke upar le jaayein, loop rok do.

40 tak khiladi hain, to `C(40, 8) ≈ 77` million tak teams. Tests vaada karte hain ki upar ki search zyada se zyada 300000 calls karti hai: in checks waali search tez hai, aur har team banane waali nahi.
