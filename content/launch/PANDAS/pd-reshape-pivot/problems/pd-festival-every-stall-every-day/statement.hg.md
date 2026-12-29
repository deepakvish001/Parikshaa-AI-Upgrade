Har stall ke har din ke paise ka total nikaalo, **har stall ki har din ki ek line** ke saath.

**`full_register(receipts)` likho.** `receipts` ek DataFrame hai jisme columns `stall`, `day` aur `money` hain. Ek stall ki ek din me kai receipts ho sakti hain, ya ek bhi nahi.

**Totals ki ek Series return karo** jiska do-level index `(stall, day)` ho, pehle stall name se aur phir din ke number se sorted.

Stalls wahi hain jinki koi receipt hai. Din wo saare numbers hain jo **kisi bhi** receipt me aate hain. Jis stall ki aise kisi din koi receipt nahi, uska total `0` hai.
