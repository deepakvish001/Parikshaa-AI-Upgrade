Ek farm apni boriyon ka weight list `sacks` mein rakhta hai, bharne ke order mein. Ek kharidar unhe ek ek karke dekhta hai, aur use kam se kam `box[0]` kg ki bori hi chahiye.

**`view(sacks, box)` likho.** Ye ek generator return kare jo list ke order mein har wo bori de jo **dekhne ke waqt** kaafi bhaari ho. List copy nahi karni, aur maange jaane se pehle boriyan chunni nahi hain.

Aas paas ka program likha hua hai. Wo `view` ko ek baar call karta hai, phir ye commands chalata hai:

- `next`: generator se ek bori maango aur uska weight print karo, ya `-1` agar dene ko kuch nahi.
- `add w`: usi list mein `w` kg ki bori jodo.
- `limit x`: `box[0]` ko `x` karo.

Jo generator ek baar khatam ho gaya wo khatam hi rehta hai, chahe baad mein boriyan judein.
