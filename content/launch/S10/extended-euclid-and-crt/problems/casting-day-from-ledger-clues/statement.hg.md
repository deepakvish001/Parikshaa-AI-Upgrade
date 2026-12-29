Anjaan din `X` ke remainder clues kram me padho aur batao wo kya kehte hain.

- `X` `1` se `N` ke beech hai: `1 ≤ X ≤ N`.
- Clue `i` kehta hai: `X` ko `p_i` se divide karne par remainder `r_i` bachta hai. `n` clues hain, aur kuch galat ho sakte hain.

**Do numbers batao:**

- Agar koi din saare `n` clues fit nahi karta: `-1` aur `k`, jahan pehle `k` clues wo sabse chhoti shuruaat hain jise koi din fit nahi karta.
- Agar theek ek din saare `n` clues fit karta hai: `k` aur `X`, jahan `k ≥ 1` wo sabse kam pehle clues hain jinse sirf ek mumkin din bachta hai.
- Agar do ya zyada din saare `n` clues fit karte hain: `0` aur aise dino ki ginti.

Function `castingDay(N, p, r)` likho (Python aur C me: `casting_day`) jo dono numbers lautaye.
