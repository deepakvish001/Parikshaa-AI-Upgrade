**2 classes likho, gaon ke milk centre ke liye `Centre` aur dairy ke office ke liye `Office`, taaki har milk slip dono jagah theek ek baar gini jaaye, jabki beech ke network me messages kho jaate hain ya do baar pahunchte hain, aur dono servers crash hote hain.**

Har taraf ki apni disk hai. Program `Centre(disk)` aur `Office(disk)` banata hai, shuru me aur us taraf ke crash ke baad phir se. **Crash ke baad sirf disk bachti hai.** `__init__` use padh sakta hai.

- `disk.get(name)` us naam par saved value lautata hai, ya `None`.
- `disk.save(values)` naamon (texts) se values tak ki ek dictionary leta hai, aur sab save karta hai ya, crash me, kuch bhi nahi. Baaki naam apni purani value rakhte hain. Values numbers, texts, aur inki lists ya dictionaries (texts keys ke saath) hain.

**`Centre`**

- `record(slip, farmer, litres)`: nayi slip gino. Clerk slip ko phir enter kar sakta hai, usi data ke saath, bahut baad me bhi: tab kuch nahi badalta.
- `waiting()` bina receipt wali slips `[slip, farmer, litres]` ki tarah lautata hai, jis kram me wo record hui thin.
- `receipt(slip)`: ye slip office ke paas hai. Ye ek se zyada baar aa sakti hai.
- `total(farmer)`: farmer ki saari recorded slips ke litres, ya 0.

**`Office`**

- `receive(slip, farmer, litres)`: slip gino, agar pehle gini nahi gayi. Jab ye call lautti hai, ek receipt wapas jaati hai.
- `total(farmer)`: farmer ke liye gine gaye litres, ya 0.

**Crash** sirf `record`, `receipt` aur `receive` me aate hain: call ke pehle `save` se theek pehle ya theek baad, ya call ke ant me, agar wo kuch save nahi karti. Us jagah ke baad kuch nahi chalta, aur koi receipt wapas nahi jaati. Unhe catch mat karo. `record` crash ho, to clerk slip ko turant phir enter karta hai.
