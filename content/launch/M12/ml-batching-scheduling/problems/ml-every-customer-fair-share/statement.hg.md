Ek print shop mein ek hi machine hai aur bahut saare customers. Unmein se ek ek saath sau moti kitaabein le aata hai. Agar dukaan sirf aane ke order mein kaam kare, to baaki sab din bhar wait karte hain. Jis model server ko bahut saare clients share karte hain, uski bhi yahi mushkil hai, isliye wo har client ka ek **counter** rakhta hai: is client ko ab tak kitni service mili. Ye sab CPU par simulate kiya gaya hai.

`m` clients hain, number 0 se `m − 1` tak, sabka counter shuru mein 0. Request i time `arrive[i]` par client `client[i]` se aati hai, use `prompt[i]` tokens padhne aur `out[i]` tokens likhne hain. Ek token padhne mein `u` ms aur likhne mein `v` ms lagte hain, isliye request ko itne milliseconds chahiye:

$$\text{cost}_i = u \cdot \text{prompt}_i + v \cdot \text{out}_i$$

Server ek time par **ek** request par kaam karta hai aur beech mein nahi rukta. Client **waiting** hai agar uski kam se kam ek request aa chuki hai aur shuru nahi hui; jis request par kaam chal raha hai wo nahi gini jaati. Niyam:

- **Request aati hai.** Agar uska client theek pehle waiting nahi tha, aur kam se kam ek aur client waiting hai, to us client ka counter waiting clients ke sabse chhote counter tak **badhaya** jaata hai, agar wo usse kam tha. Use kabhi ghataya nahi jaata. Agar koi aur waiting nahi hai, to wo waisa hi rehta hai. Iske baad client waiting hai.
- **Server khaali hai** aur koi waiting hai: wo sabse chhote counter wale waiting client ko leta hai (barabar counters: sabse chhota client number) aur us client ki sabse pehli request (sabse chhota i) shuru karta hai. Usi pal request ki poori cost client ke counter mein jud jaati hai.

Requests aane ke order mein di gayi hain, aur barabar time wali input ke order mein ek ke baad ek aati hain. Agar request theek usi pal aati hai jab server khaali hota hai, to pehle arrival gini jaati hai, phir server chunta hai.

**`fair_turns(m, client, arrive, prompt, out, u, v)` likho.** Do whole-number arrays return karo: har request ke shuru hone ka time, aur har client ka final counter. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
