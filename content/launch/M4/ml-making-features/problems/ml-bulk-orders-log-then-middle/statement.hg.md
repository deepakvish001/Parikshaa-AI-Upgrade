Nagpur ka ek kirana depot apne orders ek table mein rakhta hai: har order ki ek row, har item ka ek column, har cell mein boriyan. **Negative** number ka matlab hai ki boriyan wapas aayin. Zyadatar orders chhote hain, par shaadi ka halwai hazaar guna zyada maang sakta hai, aur tab saare aam orders ek jaise dikhte hain.

Depot har column ko do steps mein theek karta hai. Pehle har number ko dabaya jaata hai, bade ko sabse zyada, aur uska sign wahi rehta hai. Yahan $\log$ natural log hai:

$$g(x) = \text{sign}(x) \cdot \log(1 + |x|)$$

Phir **purane** orders ke dabe hue numbers se har column $j$ ka ek beech aur ek chaudai milti hai. $Q_p$ us column ke dabe hue purane numbers ka quantile hai:

$$z = \frac{g(x) - Q_{0.5}}{Q_{0.75} - Q_{0.25}}$$

$Q_p$ ke liye $n$ numbers ko sort karo aur position $p \cdot (n - 1)$ par jao, ginti 0 se. Agar wo do numbers ke beech pade, to unke beech ki seedhi line wali value lo. Agar chaudai $Q_{0.75} - Q_{0.25}$ 0 ho, to uski jagah 1 se divide karo.

**`calm_orders(old, new)` likho.** `old` shape `(n, d)` ka integer array hai aur `new` shape `(m, d)` ka. Shape `(m, d)` ka float array return karo jismein `new` ke har cell ka $z$ ho. Naye orders se koi beech ya chaudai nahi badalni chahiye. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
