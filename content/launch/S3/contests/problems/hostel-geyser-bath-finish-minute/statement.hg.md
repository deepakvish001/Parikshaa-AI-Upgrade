**Har sawaal ke liye batao ki nahaana kis minute par khatam hota hai.** Agar aisa nahaana kabhi ho hi nahi sakta, to jawab `-1` hai.

Geyser ek tay cycle me chalta hai jo minute `0` se shuru hoti hai: `w` minute garam paani, phir `r` minute nahi (dobara garam hota hai), aur aise hi hamesha. Yaani garam periods minute `0` se minute `w` tak, minute `w + r` se minute `2w + r` tak, aur aage bhi aise hi hain.

- Ek student minute `t` par ready hai.
- Use `d` minute garam paani **bina ruke** chahiye: ek baar shuru kiya to beech me rok kar baad me poora nahi kar sakti.
- Wo jitna jaldi ho sake shuru karti hai, par minute `t` se pehle nahi.

Function `finishMinute(w, r, t, d)` likho (Python aur C me: `finish_minute`) jo ye minute lautaye. Ye har sawaal ke liye ek baar call hota hai.
