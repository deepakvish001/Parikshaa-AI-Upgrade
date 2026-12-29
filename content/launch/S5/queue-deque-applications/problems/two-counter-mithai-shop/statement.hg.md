Ek dukaan ke do counter `A` aur `B` hain, har ek line ke order me ek time par ek order pack karta hai. Customer **kam logon** wale counter par jaata hai (jiska pack ho raha hai use ginte hue), barabari me `A`. `n` customers aane ke order me diye hain; customer `i` minute `a` par aata hai aur `s` minute lagte hain. Packing aane par, ya us counter ke pichhle wale ke khatam hone par, jo baad me ho, shuru hoti hai.

- Jiski packing minute `a` par khatam hui, wo minute `a` par aane wale se pehle ja chuka hai.
- Ek hi minute me aaye customers input order me ek ek karke chunte hain.

**Har customer ke liye counter aur uski packing khatam hone ka minute print karo.**

Har counter ke liye finish times ki ek queue rakho. `pickCounter(a)` likho, jo minute `a` tak khatam hue sabko hataaye aur `A` ke liye `0`, `B` ke liye `1` lautaaye, aur `joinCounter(c, a, s)`, jo customer ko counter `c` me jode aur finish time lautaaye. Python aur C me naam `pick_counter` aur `join_counter` hain. Finish times `2^31` se bahut bade ho sakte hain: 64-bit integers use karo.
