**Pehle `S` se `E` tak route ki safety jitni ho sake badi karo. Us safety wale routes me sabse kam steps batao.** Dono numbers print karo, ya `-1 -1` agar koi route nahi.

- Map `n` rows aur `m` columns ka grid hai. `S` start, `E` khazana, `X` trap, `#` chattaan aur `.` khuli zameen.
- Square ki **danger distance** kisi bhi trap tak `|r1 - r2| + |c1 - c2|` ki sabse chhoti value hai, jahan square row `r1`, column `c1` me aur trap row `r2`, column `c2` me hai. Chattaanein ise nahi badalti.
- Route ki **safety** uske saare squares, `S` aur `E` samet, me sabse chhoti danger distance hai.
- Route upar, neeche, left ya right steps se jaata hai, aur chattaan ya trap par kabhi nahi.

`safestRoute(map)` likho (Python aur C me: `safest_route`) jo ye do numbers lautaye.
