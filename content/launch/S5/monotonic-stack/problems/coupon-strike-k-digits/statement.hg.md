Tumhe digits ki string `s` aur ek number `k` diya hai. **Theek `k` digits kaato** taaki bache digits, apne order me, **sabse chhota** number banayein.

Aage ke zeros nahi gine jaate (`0200`, `200` hai). Saare digits kaat do, ya sirf zeros bachein, to number `0` hai. Jaise `52817`, `k = 2` me `5` aur `8` kaatne par `217` bachta hai.

**Har coupon ke liye wo sabse chhota number print karo, aage ke zeros ke bina.**

`smallestAfterStrike(s, k)` function likho (Python aur C me: `smallest_after_strike`) jo use string me lautaaye. **Rakhe gaye digits ka stack** use karo: shuru se scan karke ek ek digit kaatna `2 · 10^5` digits par bahut slow hai jab `s` itni lambi ho.
