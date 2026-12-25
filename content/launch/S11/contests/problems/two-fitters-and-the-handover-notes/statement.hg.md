Rocket factory ko `n` pumps assemble karne hain. Pumps ek logbook me kram se likhe hain, aur har pump do fitters, Meera ya Kabir, me se ek ko milta hai. Pump `i` par Meera ko `a_i` minute lagte hain, aur Kabir ko `b_i` minute.

Dono fitters alag benches par ek saath kaam karte hain, to koi kisi ka wait nahi karta. Lekin logbook matter karti hai: agar pump `i` (jab `i > 1`) pump `i - 1` se alag fitter ko milta hai, to pump `i` wala fitter pehle notes padhta hai, jisse **usi fitter** ke time me `s` minute judte hain. Pump `1` ke liye kabhi padhna nahi padta.

Fitter ka total uske pump times aur padhne ke times ka jod hai. Kaam tab khatam hota hai jab dono totals poore ho jayein, yaani bade wale total par.

**Har pump ke liye fitter aise chuno ki kaam jaldi se jaldi khatam ho, aur wo time batao.**

Function `earliestFinish(a, b, s)` likho (Python aur C me: `earliest_finish`).
