Ek space port me `k` docks hain, number `1` se `k` tak. Shuru me sab khaali hain. `n` ships diye gaye order me aate hain; ship `i` minute `a` par aata hai aur use `d` minutes ke liye dock chahiye.

Jab ship aata hai:

- Agar kuch docks khaali hain, to wo **sabse chhote number** wala khaali dock leta hai. Jis dock ka kaam minute `a` par khatam hota hai wo minute `a` par khaali maana jaata hai.
- Warna wo sabse pehle khaali hone wala dock book karta hai (barabari me chhota number) aur intezaar karta hai. Us dock ki agli booking is ship ke khatam hone ke baad hi shuru ho sakti hai.
- Lekin agar ye intezaar `w` minutes se **zyada** hai, to ship turant chala jaata hai aur kuch book nahi karta.

**Batao kitne ships chale jaate hain, aur kaunsa dock sabse zyada ships ko serve karta hai.** Agar kai docks barabar sabse zyada serve karein, to sabse chhota number lo.

Function `portReport(k, w, ships)` likho (Python aur C me: `port_report`) jo ye do numbers lautaye.
