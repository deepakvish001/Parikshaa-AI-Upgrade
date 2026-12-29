Lanterns ki row ke ek hisse ko naye set se badlo. Har lantern ek number hai, uska colour code. Naya set lamba, chhota ya khaali ho sakta hai.

**Function `replace_part(row, start, end, new)` likho.** Positions `1` se gini jaati hain. `start` se `end` tak (dono shaamil) ke lanterns nikaalo, aur wahan list `new` ke lanterns isi order me lagao. Jab `end = start - 1` ho, to kuch nahi nikalta, aur `new` position `start` ke theek pehle lagta hai.

Function kuch return nahi karta: wo `row` ko hi badalta hai. Aas paas ka program har change ke baad **wahi list** padhta hai.
