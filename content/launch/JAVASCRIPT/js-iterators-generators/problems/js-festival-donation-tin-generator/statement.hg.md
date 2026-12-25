Mela committee `m` chanda dabbe rakhti hai. Har dabbe ka rupaye mein ek goal hai aur apna alag total.

**Generator function `donationTin(goal)` likho.** Program usse sirf `next(value)` se baat karta hai:

- Pehla `next` dabba shuru karta hai. Wo total, `0`, yield karta hai. Is pehli call mein di gayi value ka koi matlab nahi.
- Baad ka har `next(x)`, `x > 0` ho to `x` rupaye ka chanda jodta hai. `x = 0` ho to dabbe mein bacha sabse naya chanda wapas nikalta hai; koi na ho to kuch nahi badalta.
- Jab tak total `goal` se kam hai, generator naya total yield karta hai.
- Jaise hi total `goal` ya usse zyada ho, generator dabbe mein bache chandon ki ginti **return** karta hai.
