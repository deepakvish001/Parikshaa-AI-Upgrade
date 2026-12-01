Binary search 2 tarah se aata hai. Interviews me aksar tumse ise **whiteboard par bina bugs ke likhne** ko kaha jaata hai, aur phir thoda badalne ko: descending array, pehli copy, insertion point, rotated array. Interviewers 3 classic bugs par nazar rakhte hain: beech, loop condition aur moves. Likhte waqt invariant zor se bolo: "agar x yahan hai, to `lo` aur `hi` ke beech hai".

Contests me ye zyaadatar **ek badi solution ke andar ka auzaar** hai. Ek baar sort karo, phir har query ka jawab 1 ya 2 searches se do, to kul O((n + q) log n) hai. Aam shabd: "har query ke liye", "kitni values zyada se zyada", "sabse paas wala", "k-th", aur n, q ≤ 2 · 10^5 jaisi limits jo har query par scan ko rok deti hain.

Submit karne se pehle ek achhi aadat: apna search **khaali range**, 1 element, sabse chhote se bhi chhota x, sabse bade se bhi bada x, beech me gayab x, aur kai baar aane wale x par test karo.
