Mrs. Kulkarni Jaipur ke ek school me maths padhati hain. Har class ke liye unke paas test marks ki ek list hai, roll number ke kram me likhi hui. Staff meeting me wo har list se sirf teen marks padhti hain: **pehla** mark, **aakhri** mark aur **beech ka** mark.

**Har class list ke liye pehla, aakhri aur beech ka mark print karo.**

Marks size `n` ke array `a` me rakhe hain, boxes `0` se `n - 1` tak. Beech ka mark box `(n - 1) / 2` wala hai, neeche ki taraf round karke:

- `n = 5`: boxes `0 1 2 3 4`, beech ka box `(5 - 1) / 2 = 2`;
- `n = 4`: boxes `0 1 2 3`, beech ka box `(4 - 1) / 2 = 1`. Even `n` par beech me do boxes hote hain, aur hum **baayan** wala lete hain;
- `n = 1`: akela box `0` hi pehla, aakhri aur beech ka box hai.

Teen functions likho:

- `firstMark(a)` pehla mark lautata hai;
- `lastMark(a)` aakhri mark lautata hai;
- `middleMark(a)` beech ka mark lautata hai.

Baaki program har list padhta hai aur teeno jawab ek line me print karta hai, is kram me: pehla, aakhri, beech ka. Har list me kam se kam 1 mark hota hai.
