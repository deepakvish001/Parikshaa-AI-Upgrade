Raghu ke paas apne gaon ke khet ka map hai. Map barabar squares ki grid hai, har square 1 metre chauda. `land[i][j]` `1` hai agar square khet hai, aur `0` agar paani hai.

Wo **khet wale square ki har us side par baad lagayega jo paani ya map ke kinare ki taraf hai**. Side se jude do khet squares ke beech baad nahi chahiye. Har side 1 metre lambi hai. Khet ke andar wale talaab me bhi paani hai, to uske chaaron taraf bhi baad lagti hai.

**Baad ki kul lambai metre me nikaalo.**

Function `fenceLength(land)` likho (Python aur C me: `fence_length`) jo ye lambai lautaye. Agar koi khet square nahi hai, to `0` lautao.
