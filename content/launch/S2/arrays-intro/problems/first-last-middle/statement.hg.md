**`t` lists me se har ek ka pehla, aakhri aur beech ka mark print karo.**

Marks size `n` ke array `a` me hain, boxes `0` se `n - 1`. Beech ka mark box `(n - 1) / 2` me hai, neeche round karke:

- `n = 5`: boxes `0 1 2 3 4`, beech `(5 - 1) / 2 = 2`;
- `n = 4`: boxes `0 1 2 3`, beech `(4 - 1) / 2 = 1`, do beech walon me se **baayan**;
- `n = 1`: box `0` hi pehla, aakhri aur beech.

Teen functions likho:

- `firstMark(a)` pehla mark return karta hai;
- `lastMark(a)` aakhri mark return karta hai;
- `middleMark(a)` beech ka mark return karta hai.

Aas-paas ka program teeno jawab ek line me print karta hai: pehla, aakhri, beech. Har list me kam se kam 1 mark hai.
