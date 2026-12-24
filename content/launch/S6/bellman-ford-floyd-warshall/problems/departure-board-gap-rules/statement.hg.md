Ek airline `n` flights ke departure minutes plan karti hai. Flight `i` minute `ready_i` se pehle nahi ja sakti aur minute `last_i` ke baad nahi jaani chahiye. Do flights `u` aur `v` ke beech `m` rules bhi hain:

- type `1 u v d`: `v`, `u` ke **kam se kam** `d` minute baad jaati hai;
- type `2 u v d`: `v`, `u` ke **zyada se zyada** `d` minute baad jaati hai.

Type 2 rule me `v`, `u` se pehle bhi ja sakti hai. Time poore minutes me hai.

**Har flight ko uska sabse jaldi departure minute do jisse saari windows aur rules poore hon.** Rules aapas me ya windows se takra bhi sakte hain: agar koi plan sab rules poore na kar sake, to `NO` print karo. Jab plan hota hai, to ek aisa plan hota hai jisme har flight ek saath apne sabse jaldi time par hoti hai.

Function `departureTimes(n, ready, last, rules)` likho (Python aur C me: `departure_times`).
