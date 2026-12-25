Ek temple ki ghanti kisi anjaan din `X` ko dhali thi, jahan `1 ≤ X ≤ N` hai. Ek purane bahi-khate me `n` clues ek ke baad ek likhe hain. Clue `i` kehta hai: `X` ko `p_i` se divide karne par remainder `r_i` bachta hai.

Ek itihaaskaar clues ko **kram se** padhta hai. Koi clue galat ho sakta hai, isliye khata apne aap se takra sakta hai.

**Batao poora khata kya kehta hai**, do numbers me:

- Agar `1` se `N` tak koi din saare `n` clues par sahi nahi baithta: `-1` aur `k`, jahan pehle `k` clues khate ki sabse chhoti shuruaat hai jis par koi din sahi nahi.
- Agar theek ek din saare `n` clues par sahi hai: `k` aur `X`, jahan `k ≥ 1` un pehle clues ki sabse chhoti ginti hai jinse hi ek din bachta hai.
- Agar do ya zyada din saare `n` clues par sahi hain: `0` aur aise dino ki ginti.

Function `castingDay(N, p, r)` likho (Python aur C me: `casting_day`) jo ye do numbers lautaye.
