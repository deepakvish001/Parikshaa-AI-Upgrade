Tree path par trolley ki har trip ke liye batao ki kitne tonne koyla giraya gaya.

- `n` caves hain. Cave `1` mine ke muh par hai, aur baaki har cave se us purani cave tak tunnel hai jisse wo khodi gayi, to kinhi do caves ke beech theek ek raasta hai.
- Har cave me ek post hai. Post idle hai, ya uske paas do numbers `a` aur `c` hain. Jab trolley aisi post par rukti hai jo idle nahi, to is order me:

1. Trolley me `a` tonne koyla dala jaata hai.
2. Agar ab usme `c` tonne se zyada hai, to koyla giraya jaata hai jab tak theek `c` tonne na bache.

Idle post kuch nahi karta. Shuru me saari posts idle hain. Phir `q` cheezein hoti hain:

- `1 u v a c`: `u` se `v` ke raaste ki har post par, dono ends par bhi, `a` aur `c` set ho jaate hain. Purane numbers bhula diye jaate hain.
- `2 u v x`: `x` tonne wali trolley cave `u` se cave `v` tak jaati hai. Raaste ki har post par ek baar rukti hai, order me, `u` par sabse pehle aur `v` par aakhir me.

**Har poori trip me gira hua tonne lautao.** Trip se posts nahi badalte.

`coalThrown(n, p, ops)` likho (Python aur C me: `coal_thrown`) jo answers order me lautaye.
