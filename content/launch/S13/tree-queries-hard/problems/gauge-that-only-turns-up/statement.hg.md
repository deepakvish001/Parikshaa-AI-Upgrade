Ek mine me `n` caves hain. Cave `1` mine ke muh par hai, aur baaki har cave kisi purani cave se khodi gayi hai, dono ke beech ek tunnel hai. Isliye kinhi do caves ke beech theek ek raasta hai. Cave `i` me gas level `a_i` hai.

Ek inspector ke paas gauge hai. Uski sui apne aap kabhi neeche nahi aati: har cave me gauge cave ke gas level ko apni dikhayi hui value se compare karta hai. Agar gas level **strictly bada** hai, to sui upar jaakar isi level par aa jaati hai. Agar barabar ya chhota hai, to kuch nahi hota.

`q` cheezein ek ke baad ek hoti hain:

- `1 v y`: cave `v` ka gas level ab `y` hai.
- `2 u v h`: inspector gauge ko `h` par set karta hai aur phir cave `u` se cave `v` tak chalta hai. Gauge raaste ki har cave ko isi order me check karta hai, `u` pehle aur `v` aakhir me.

**Har walk ke liye batao ki sui kitni baar upar jaati hai.** Walk se pehle gauge ko `h` par set karna nahi ginte. Walk se gas levels nahi badalte.

Function `gaugeTurns(n, p, a, ops)` likho (Python aur C me: `gauge_turns`) jo answers order me lautaye.
