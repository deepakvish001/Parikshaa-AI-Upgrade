Gaon ke mele mein stalls receipts jama karte hain: stall, din ka number aur paise. Ek stall ek din mein kai receipts de sakta hai, ya ek bhi nahi. Committee ko poora register chahiye jisme **har stall ki har din ki ek line** ho.

**`full_register(receipts)` likho.** `receipts` ek DataFrame hai jisme columns `stall`, `day` aur `money` hain. Totals ki ek **Series** return karo jiska do-level index `(stall, day)` ho, pehle stall name se aur phir din ke number se sorted.

Stalls wahi hain jinki koi receipt hai. Din wo saare numbers hain jo **kisi bhi** receipt mein aate hain. Jis stall ki aise kisi din koi receipt nahi, uska total `0` hai.
