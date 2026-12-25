Ek coal mine me `n` caves hain. Cave `1` mine ke muh par hai, aur baaki har cave kisi purani cave se khodi gayi hai, dono ke beech ek tunnel hai. Isliye kinhi do caves ke beech theek ek raasta hai.

Har cave me coal trolley ke liye ek post hai. Post ya to idle hai, ya uske paas do numbers `a` aur `c` hain. Jab trolley kisi aise post par rukti hai jo idle nahi hai, to is order me do cheezein hoti hain:

1. Trolley me `a` tonne koyla dala jaata hai.
2. Agar ab trolley me `c` tonne se zyada hai, to koyla giraya jaata hai jab tak theek `c` tonne na bache.

Idle post kuch nahi karta. Shuru me saare posts idle hain. Phir `q` cheezein ek ke baad ek hoti hain:

- `1 u v a c`: `u` se `v` ke raaste ke har post par, dono ends par bhi, numbers `a` aur `c` set ho jaate hain. Uske purane numbers bhula diye jaate hain.
- `2 u v x`: `x` tonne wali trolley cave `u` se chalkar cave `v` tak jaati hai. Raaste ke har post par wo ek baar rukti hai, order me, sabse pehle `u` par aur aakhir me `v` par.

**Har trolley ke liye batao ki poori trip me kitne tonne koyla giraya gaya.** Trip se posts nahi badalte.

Function `coalThrown(n, p, ops)` likho (Python aur C me: `coal_thrown`) jo answers order me lautaye.
