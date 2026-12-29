Ek counter par riders ki ek line serve hoti hai. Same app ke riders zyada se zyada `c` ke **bunch** me saath khade hote hain, aur line bunches ki kataar hai. **Har serve event ke liye jaane wale rider ka number batao, ya `-1` agar koi wait nahi kar raha.**

Events ek ke baad ek hote hain:

- **App `g` ka rider aata hai.** Sirf app `g` ka **sabse naya** bunch dekho (jo sabse baad me shuru hua). Wo abhi line me ho aur usme `c` se kam riders hon to rider uske aakhir me judta hai. Warna line ke peeche naya bunch shuru karta hai.
- **Counter serve karta hai.** Aage wale bunch ka pehla rider chala jaata hai. Khaali bunch line se hat jaata hai.

Riders ko aane ke kram me `1, 2, 3, ...` number milta hai.

Function `serveOrder(c, events)` likho (Python aur C me: `serve_order`). Event `0` matlab serve, aur event `g > 0` matlab app `g` ka rider aaya.
