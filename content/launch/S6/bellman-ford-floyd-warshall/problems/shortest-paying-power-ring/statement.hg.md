**Kamaane wali ring me sabse kam kitni trades hoti hain, ye batao.** Koi ring na kamaaye to `-1` print karo.

- `n` zones aur `m` possible one-way trades hain.
- Trade `u v w` power ka ek block zone `u` se zone `v` le jaati hai aur uski cost `w` hai. Negative cost matlab trader paise kamaata hai.
- **Ring** trades ki wo chain hai jo kisi zone se shuru hokar usi zone par khatam hoti hai.
- Ring **kamaati hai** agar uski total cost zero se kam ho.

`shortestRing(n, trades)` likho (Python aur C me: `shortest_ring`).
