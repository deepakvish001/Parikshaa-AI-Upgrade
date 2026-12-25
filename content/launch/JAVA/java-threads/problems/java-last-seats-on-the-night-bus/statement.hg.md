Ek night bus mein `seats` seats hain, aur kai ticket counters unhe bechte hain. Kabhi kabhi kuch counters **ek hi pal mein** bechte hain, har ek apne thread par.

**Class `Bus` likho.**

- `Bus(int seats)` saari seats khali ke saath shuru hota hai.
- `boolean book(int k)`: agar kam se kam `k` seats khali hain, to `Gate.pause()` call karo (ticket ki printing), phir `k` seats lo aur `true` return karo. Warna kuch mat badlo aur `false` return karo. `Gate.pause()` **check ke baad aur seats lene se pehle** aana chahiye.
- `boolean cancel(int k)`: agar kam se kam `k` seats booked hain, to unmein se `k` khali karo aur `true` return karo, warna `false`.
- `int left()` khali seats ki ginti return karta hai.

Bus kabhi ek seat do baar na beche, threads kaise bhi chalein. Class ke aas paas ka program likha hua hai aur wahi calls karta hai.
