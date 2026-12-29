**`n` flights me har ek ko uska sabse jaldi departure minute do, jisse saari time windows aur rules poore hon.** Time poore minutes me hai.

- Flight `i` minute `ready_i` se pehle nahi ja sakti aur minute `last_i` ke baad nahi jaani chahiye.
- Do flights `u` aur `v` ke beech `m` rules hain:
  - type `1 u v d`: `v`, `u` ke **kam se kam** `d` minute baad jaati hai;
  - type `2 u v d`: `v`, `u` ke **zyada se zyada** `d` minute baad jaati hai. Yahan `v`, `u` se pehle bhi ja sakti hai.

Rules aapas me ya windows se takra sakte hain. Agar koi plan sab rules poore na kar sake, to `NO` print karo. Jab plan hota hai, to ek aisa plan hota hai jisme har flight ek saath apne sabse jaldi time par hoti hai.

`departureTimes(n, ready, last, rules)` likho (Python aur C me: `departure_times`).
