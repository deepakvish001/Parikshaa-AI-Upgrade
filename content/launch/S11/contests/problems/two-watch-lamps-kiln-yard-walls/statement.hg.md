Nadi port ke paas ek eent bhatte ke yard ki boundary `n` seedhi deewaron se bani hai. Upar se dekhne par yard ek **strictly convex** polygon hai: koi dent nahi, aur do padosi deewarein ek seedhi line me nahi. Uske corners counter-clockwise order me diye hain.

`q` raaton me se har raat chaukidaar do ooche lamp do points par rakhta hai. Lamp kisi deewar ka **bahari hissa** tab roshan karta hai jab lamp us deewar se guzarne wali seedhi line ke strictly bahar wali taraf ho. Us line par hi rakha lamp deewar ko roshan nahi karta. Deewarein roshni ko aur kisi tarah nahi rokti. Isliye yard ke andar ya boundary par rakha lamp koi bahari hissa roshan nahi karta.

**Har raat ke liye batao ki kitni deewarein do me se kam se kam ek lamp se roshan hain, aur kitni dono se.**

Ek raat ke liye function `litSides(n, xs, ys, a, b, c, d)` likho: corners `(xs[i], ys[i])` hain, lamps `(a, b)` aur `(c, d)` par hain. Wo dono ginti lautata hai.
