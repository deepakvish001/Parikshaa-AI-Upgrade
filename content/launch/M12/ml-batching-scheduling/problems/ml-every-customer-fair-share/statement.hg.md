Kai clients wale shared model server ka fair scheduler simulate karo, har client ko ab tak mili service ke **counter** se.

`m` clients hain, 0 se `m − 1`, sabka counter shuru me 0. Request i time `arrive[i]` par client `client[i]` se aati hai, `prompt[i]` tokens padhne aur `out[i]` tokens likhne hain. Token padhna `u` ms, likhna `v` ms, to request ko chahiye

$$\text{cost}_i = u \cdot \text{prompt}_i + v \cdot \text{out}_i$$

milliseconds. Server ek baar me **ek** request par kaam karta hai aur beech me nahi todta. Client **waiting** hai agar uski kam se kam ek request aa chuki aur shuru nahi hui; chal rahi request nahi ginti. Rules:

- **Request aati hai.** Uska client theek pehle waiting nahi tha, aur kam se kam ek doosra client waiting hai, to client ka counter waiting clients ke sabse chhote counter tak **badhaya** jaata hai (agar neeche tha). Ghataya kabhi nahi. Koi aur waiting na ho to wahi rehta hai. Uske baad client waiting hai.
- **Server free** hai aur koi waiting hai: sabse chhote counter wala waiting client lo (barabar ho to chhota client number) aur uski sabse pehli request (chhota i) shuru karo. Usi moment request ka poora cost client ke counter me judta hai.

Requests arrival order me di hain, aur barabar time wali input order me ek ke baad ek aati hain. Request theek us moment aaye jab server free ho, to pehle arrival ginta hai, phir server chunta hai.

**`fair_turns(m, client, arrive, prompt, out, u, v)` likho.** **Do whole-number arrays return karo:** har request ka start time, aur har client ka final counter. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
