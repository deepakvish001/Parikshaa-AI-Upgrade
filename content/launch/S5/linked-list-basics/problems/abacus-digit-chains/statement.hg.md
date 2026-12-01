Meera ma'am ki abacus class me students bahut lambe numbers jodne ka abhyaas karte hain. Har number ek dhaage par digit cards ki chain ki tarah likha hota hai, aur dhaaga hamesha **units digit** se shuru hota hai: pehla card units hai, agla card tens, phir hundreds, aur aise hi aage. To chain `6 → 7 → 4 → 9 → 9` number 99476 hai.

Tumhe aisi chains ke `t` jode milte hain. **Har jode ke liye jod ki chain banao, wo bhi units digit pehle, aur uske digits print karo.**

Ek function `addLists(a, b)` likho (Python aur C me: `add_lists`) jo do digit lists ke heads le aur jod ke digits wali ek **nayi** list ka head lautaye. Input har list ko uske digits list ke kram me deta hai; pehle lists banao (asli nodes, ya ek array pool jahan ek index pointer ka kaam karta hai aur `-1` `nullptr` / `null` ka), phir unhe jodo.

Ek number me `10^5` tak digits ho sakte hain, kisi bhi built-in integer type ki kshamata se bahut zyada. Numbers me koi leading zero nahi hai, aur jod me bhi nahi.

> **Note:** Dono numbers ki lambai alag ho sakti hai, aur aakhri column phir bhi carry de sakta hai: 5 + 5 = 10 list `0 → 1` hai, dono numbers se ek digit lambi.
