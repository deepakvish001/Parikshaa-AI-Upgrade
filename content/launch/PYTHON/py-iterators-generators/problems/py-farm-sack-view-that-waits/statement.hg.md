Aisa generator likho jo list ki kaafi bhaari boriyan ek ek karke dikhaye. `sacks` me boriyon ke weight hain, aur wahi bori chahiye jo kam se kam `box[0]` kg ho.

**`view(sacks, box)` likho.** Ye ek generator return kare jo list ke order me har wo bori de jo **dekhne ke waqt** kaafi bhaari ho. List copy nahi karni, aur maange jaane se pehle boriyan chunni nahi hain.

Aas paas ka program `view` ko ek baar call karta hai, phir ye commands chalata hai:

- `next`: generator se ek bori maango aur uska weight print karo, ya `-1` agar dene ko kuch nahi.
- `add w`: usi list me `w` kg ki bori jodo.
- `limit x`: `box[0]` ko `x` karo.

Jo generator ek baar khatam ho gaya wo khatam hi rehta hai, chahe baad me boriyan judein.
