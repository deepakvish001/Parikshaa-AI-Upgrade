Delivery control room ke paas din ke saare orders ke bill amounts hain, usi kram me jisme wo aaye. Manager is log ko **shifts** me kaatna chahta hai: har order theek ek shift me jaata hai, aur shift padosi orders ka ek lagataar tukda hai.

Shift **clean** hai agar ye dono baatein sahi hon:

- uske **pehle** order ka bill shift ke kisi bhi bill se bada na ho;
- uske **aakhri** order ka bill shift ke kisi bhi bill se chhota na ho.

Ek order wali shift hamesha clean hoti hai.

**Poore log ko clean shifts me kaatne ke tareeke gino.** Do tareeke alag hain agar koi cut ek me hai aur doosre me nahi. Ginti bahut badi ho sakti hai, to use `1000000007` se modulo karke lautao.

Function `shiftSplits(bill)` likho (Python aur C me: `shift_splits`).
