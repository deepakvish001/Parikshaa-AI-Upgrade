**Batao kitne ships chale jaate hain, aur kaunsa dock sabse zyada ships serve karta hai.**

Port me `k` docks hain, number `1` se `k`, shuru me sab khaali. `n` ships diye gaye order me aate hain; ship `i` minute `a` par aata hai aur use `d` minutes ke liye dock chahiye.

- Kuch docks khaali hon to ship **sabse chhote number** wala khaali dock leta hai. Jis dock ka kaam minute `a` par khatam ho wo minute `a` par khaali hai.
- Warna wo sabse pehle khaali hone wala dock book karta hai (barabari me chhota number) aur intezaar karta hai. Us dock ki agli booking is ship ke baad hi shuru hoti hai.
- Agar ye intezaar `w` minutes se **zyada** hai, to ship turant chala jaata hai aur kuch book nahi karta.

Kai docks barabar sabse zyada serve karein to sabse chhota number lo.

`portReport(k, w, ships)` likho (Python aur C me: `port_report`) jo ye do numbers lautaye.
