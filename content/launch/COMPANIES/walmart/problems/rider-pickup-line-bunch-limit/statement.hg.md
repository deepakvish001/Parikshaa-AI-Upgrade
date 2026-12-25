Ek store me ek pickup counter aur delivery riders ki ek line hai. Ek hi delivery app ke riders saath khade hona pasand karte hain, lekin guard ek **bunch** me zyada se zyada `c` riders allow karta hai.

Line bunches ki ek kataar hai. Ek bunch ke saare riders ek hi app ke hote hain. Events ek ke baad ek hote hain:

- **App `g` ka ek rider aata hai.** Sirf app `g` ka **sabse naya** bunch dekho (jo sabse baad me shuru hua). Agar wo abhi line me hai aur usme abhi `c` se kam riders khade hain, to rider us bunch ke aakhir me judta hai. Warna rider line ke peeche ek naya bunch shuru karta hai.
- **Counter serve karta hai.** Sabse aage wale bunch ka pehla rider chala jaata hai. Jis bunch me koi rider nahi bacha, wo line se hat jaata hai.

Riders ko aane ke kram me `1, 2, 3, ...` number milta hai.

**Har serve event ke liye jaane wale rider ka number batao, ya `-1` agar koi wait nahi kar raha.**

Function `serveOrder(c, events)` likho (Python aur C me: `serve_order`). Event `0` matlab serve, aur event `g > 0` matlab app `g` ka rider aaya.
