Treasure map `n` rows aur `m` columns ka grid hai. `S` start hai, `E` khazana, `X` trap, `#` chattaan aur `.` khuli zameen.

Kisi square ki **danger distance** us square se kisi bhi trap tak `|r1 - r2| + |c1 - c2|` ki sabse chhoti value hai, jahan square row `r1`, column `c1` me aur trap row `r2`, column `c2` me hai. Chattaanein ise nahi badaltin. Kisi route ki **safety** uske saare squares, `S` aur `E` samet, me sabse chhoti danger distance hai.

Route `S` se `E` tak upar, neeche, left ya right steps se jaata hai. Wo chattaan ya trap par kabhi nahi jaata.

**Pehle safety ko jitna ho sake bada karo. Us safety wale routes me sabse kam steps batao.** Dono numbers print karo, ya `-1 -1` agar koi route nahi.

Function `safestRoute(map)` likho (Python aur C me: `safest_route`) jo ye do numbers lautaye.
