Order quantities ko aise scale karo ki ek bada order baaki sab ko chapta na kare: signed log se dabao, phir sirf **purane** orders se robust scaling karo. Table mein har order ki ek row aur har item ka ek column hai; **negative** number matlab bore wapas aaye.

Pehle har number ko dabao, bade ko sabse zyada, sign waisa hi rakho. $\log$ natural log hai:

$$g(x) = \text{sign}(x) \cdot \log(1 + |x|)$$

Phir har column $j$ ke dabe hue **purane** numbers ek middle aur ek width dete hain. $Q_p$ unka quantile hai:

$$z = \frac{g(x) - Q_{0.5}}{Q_{0.75} - Q_{0.25}}$$

$Q_p$ ke liye $n$ numbers sort karo aur position $p \cdot (n - 1)$ par jao, 0 se ginkar. Do numbers ke beech ho to unke beech seedhi line wali value lo. Width $Q_{0.75} - Q_{0.25}$ 0 ho to 1 se bhaag do.

**`calm_orders(old, new)` likho.** `old` shape `(n, d)` ka integer array hai aur `new` shape `(m, d)` ka. `new` ke har cell ke $z$ wala `(m, d)` shape ka **float array return karo**. Naye orders se koi middle ya width nahi badalni chahiye. Inputs mat badalna.
