Ek yard `n` seedhi deewaron wala **strictly convex** polygon hai (koi dent nahi, do padosi deewarein ek line me nahi). Uske corners counter-clockwise order me diye hain.

`q` raaton me se har raat do lamp do points par rakhe jaate hain. Lamp kisi deewar ka **bahari hissa** tab roshan karta hai jab wo us deewar se guzarne wali seedhi line ke strictly bahar wali taraf ho. Us line par rakha lamp use roshan nahi karta. Deewarein roshni ko aur kisi tarah nahi rokti, isliye yard ke andar ya boundary par rakha lamp koi bahari hissa roshan nahi karta.

**Har raat ke liye batao ki kitni deewarein do me se kam se kam ek lamp se roshan hain, aur kitni dono se.**

Ek raat ke liye function `litSides(n, xs, ys, a, b, c, d)` likho: corners `(xs[i], ys[i])` hain, lamps `(a, b)` aur `(c, d)` par hain. Wo dono ginti lautata hai.
