Ek language model mein `layers` layers hain. Har layer mein `experts` tutors ki team hai aur ek router jo har token ko unmein se `k` ke paas bhejta hai. Model ek machine ke liye bahut bada hai, isliye tutors alag alag machines par rakhe jaate hain. Kuch bhi kiraye par lene se pehle hisaab lagao.

**Parameters**

- Ek tutor mein do tables hain, `d` by `h` aur `h` by `d`, aur offsets ki do rows, `h` aur `d` numbers ki.
- Ek layer ka router ek table hai, `d` by `experts`, bina offsets ke. Use har token ke liye **saare** tutors ko score dena padta hai.
- Model ke baaki sab hisson mein kul `shared` parameters hain.

**Machines**

- Har layer mein tutors `machines` machines par jitna ho sake barabar baante jaate hain: do machines mein zyada se zyada ek tutor ka farq hota hai, aur har layer mein wahi machine sabse bhari hoti hai.
- Routers aur shared hissa har machine par copy hota hai. Ek number `width` bytes leta hai.
- Har machine ek step apne `tokens` tokens se shuru karti hai. Har layer mein ek token `k` tutors ke paas jaata hai. Tutor doosri machine par ho to `d` numbers wahan jaate hain aur `d` numbers wapas aate hain. Token ki apni machine ka tutor muft hai.
- Routing barabar hai: har layer mein har machine ki `tokens * k` visits saare `experts` tutors mein barabar bantti hain. Hisse fraction ho sakte hain, par neeche ka total hamesha poora number hai.

**`tutor_bill(d, h, layers, experts, k, shared, width, machines, tokens, memory)` likho.** Paanch poore numbers return karo:

1. model ke saare parameters, har ek ek baar gina hua;
2. active parameters, yaani jo ek token ke liye kaam aate hain: shared hissa, saare routers aur har layer mein `k` tutor;
3. sabse bhari machine par rakhe bytes;
4. ek step mein machines ke beech bheje gaye bytes, saari machines aur layers milakar;
5. machines ki sabse chhoti ginti jisme sabse bhari machine zyada se zyada `memory` bytes rakhe, ya `0` agar koi ginti kaafi nahi.

Point 5 `machines` par nirbhar nahi hai. Numbers $10^{17}$ se upar ja sakte hain aur bilkul exact hone chahiye.
