`n` domes, numbers `1` se `n`, shuru me bina cable ke hain. `q` events kram se hote hain:

- `1 u v`: `u` aur `v` ke beech cable bichhaya jaata hai. Is waqt unke beech koi cable nahi hai.
- `2 u v`: `u` aur `v` ke beech ka cable hataya jaata hai. Is waqt wo maujood hai. Jodi kisi bhi kram me likhi ho sakti hai, aur cable baad me phir bichh sakta hai.
- `3 u w`: dome `u` size `w` ki tasveer bhejta hai. **Jo bhi dome is waqt `u` se juda hai, seedhe ya doosre domes ke zariye, use wo milti hai, aur `u` ko bhi.** Mili hui tasveer hamesha rehti hai.

**Har dome ke liye batao ki raat ke ant tak use mili tasveeron ka kul size kya hai.**

Function `receivedTotals(n, events)` likho (Python aur C me: `received_totals`) jo `n` totals lautaye.
