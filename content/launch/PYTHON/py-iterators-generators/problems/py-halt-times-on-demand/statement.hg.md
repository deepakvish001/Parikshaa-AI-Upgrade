Ek raat wali bus minute `start` par nikalti hai. Driver har agle halt tak ka travel time radio par batata hai, ek baar mein ek message. Helpline callers ko har halt par bus ka time batati hai: pehle `start`, phir har agla halt.

**Generator function `halt_times(start, gaps)` `yield` se likho.** `gaps` travel times par ek **iterator** hai. Pehli value `start` hai, uske liye koi message nahi chahiye. Har agli value pichhli value plus agla gap hai. Gaps khatam hote hi generator khatam.

Gap **tabhi** padhna hai jab use chahne wali value maangi jaaye: na pehle se, na sab ek saath.

Aas paas ka program likha hua hai. Har gap padhe jaane par wo `radio g` print karta hai, aur phir tumhara diya time.
