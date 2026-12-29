Kai machines par phaile mixture-of-experts model ka size, memory aur network traffic nikaalo. Uski `layers` layers me se har ek me `experts` tutors ki team aur ek router hai jo har token ko unme se `k` ke paas bhejta hai.

**Parameters**

- Tutor me do tables hain, `d` by `h` aur `h` by `d`, aur `h` aur `d` numbers wali do offset rows.
- Layer ka router ek table hai, `d` by `experts`, bina offsets. Use har token ke liye **saare** tutors score karne hain.
- Model me baaki sab milakar `shared` parameters hain.

**Machines**

- Har layer me tutors `machines` machines par jitna ho sake barabar baante jaate hain: do machines me zyada se zyada ek tutor ka farak, aur har layer me wahi machine sabse bhari hoti hai.
- Routers aur shared hissa har machine par copy hota hai. Ek number `width` bytes leta hai.
- Har machine step apne `tokens` tokens se shuru karti hai. Har layer me token `k` tutors ke paas jaata hai. Doosri machine wale tutor ke liye `d` numbers wahan jaate hain aur `d` wapas aate hain. Apni machine wala tutor free hai.
- Routing barabar hai: har layer me har machine ke `tokens * k` visits saare `experts` tutors me barabar bante hain. Shares fraction ho sakte hain, par neeche ka total hamesha whole hota hai.

**`tutor_bill(d, h, layers, experts, k, shared, width, machines, tokens, memory)` likho.** Paanch whole numbers return karo:

1. model ke saare parameters, har ek ek baar;
2. active parameters, jo ek token ke liye use hote hain: shared hissa, saare routers aur har layer me `k` tutors;
3. sabse bhari machine par rakhe bytes;
4. ek step me machines ke beech bheje bytes, saari machines aur layers milakar;
5. machines ki sabse chhoti ginti jisme sabse bhari machine zyada se zyada `memory` bytes rakhe, ya `0` agar koi ginti kaafi nahi.

Point 5 `machines` par nirbhar nahi. Numbers $10^{17}$ paar kar sakte hain aur exact hone chahiye.
