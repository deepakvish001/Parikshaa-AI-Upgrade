Sunaaron ki guild ek mukut bana rahi hai. `n` sunaar ek line me khade hain. Sunaar `i` ka **skill** `s` hai, aur wo mukut me `v` gram sone ka kaam jod sakta hai.

Mukut pehle kisi bhi ek sunaar ko diya jaata hai. Us par kaam karke wo ise **line me aage khade kisi sunaar** ko de sakta hai, zaroori nahi ki bilkul agle ko, ya wahin ruk sakta hai. Yaani mukut sunaaron `i1 < i2 < ... < ik` ke paas jaata hai, `k ≥ 1`. Ise hum ek **route** kehte hain.

Sunaar `i` se aage wale sunaar `j` ko mukut tabhi diya ja sakta hai jab ye sab sach hon:

- skill neeche nahi jaata: `s_j ≥ s_i`;
- dene wala sirf chhote kadam par bharosa karta hai: `s_j - s_i ≤ r_i`;
- lene wala sirf kareeb wale se kaam leta hai: `s_j - s_i ≤ d_j`.

**Kisi route ka sabse bada total gold work, aur is total wale routes ki ginti modulo `1000000007` batao.** Do routes alag hain agar unke sunaaron ke set alag hon. Sabse bade total wala route **best route** hai.

Guild ye bhi jaanna chahti hai ki kiske bina kaam nahi chalega. **Wo sunaar gino jo har best route me hain.**

Function `bestCrown(n, smith)` likho (Python aur C me: `best_crown`), jisme har sunaar `s, r, d, v` se diya gaya hai, jo teeno numbers lautaye.
