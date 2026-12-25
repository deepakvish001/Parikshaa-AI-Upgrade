Ek coal mine me `n` caves hain. Cave `1` mine ke muh par hai, aur baaki har cave kisi purani cave se khodi gayi hai, dono ke beech ek tunnel hai. Saare tunnels ki length barabar hai. Cave `v` ka **neeche ka hissa** matlab khud `v`, usse khodi gayi saari caves, unse khodi gayi saari caves, aur aage bhi aise hi.

Shuru me mine me koi miner nahi hai. Phir `q` cheezein ek ke baad ek hoti hain:

- `1 u v x`: `u` se `v` ke raaste ki **har** cave me, dono ends me bhi, `x` naye miners kaam shuru karte hain.
- `2 v x`: `v` ke neeche ke hisse ki **har** cave me `x` naye miners kaam shuru karte hain.
- `3`: manager ek cave me lamp room banana chahta hai. Har miner apni cave se lamp room tak sabse chhote raaste se chalta hai. Manager chahta hai ki saare miners milakar jitne tunnels chalein, wo total sabse kam ho.

**Har line `3` ke liye lamp room ki sabse achhi cave batao.** Agar kai caves barabar achhi hain, to wo lo jo cave `1` se sabse kam tunnels door hai. (Aisi cave hamesha theek ek hoti hai.) Lamp room ka sirf plan banta hai, to kuch badalta nahi.

Function `lampRoom(n, p, ops)` likho (Python aur C me: `lamp_room`) jo answers order me lautaye.
