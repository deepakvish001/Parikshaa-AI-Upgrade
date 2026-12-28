Kaveri ki mithai ki dukaan cheeni ki ek reading `x` ko chhote chhote steps ki chain se quality mark mein badalti hai. Har step ek number leta hai aur ek number deta hai. Step $i$ ke baad ka number $v_i$ hai, jahan $v_0 = x$ hai aur aakhri mark $y = v_k$ hai.

Har step ka ek naam aur ek number `c` hai (jahan step ko zaroorat nahi, wahan ye 0 hai). Yahan $v$ wo number hai jo step mein jaata hai:

- `add`: $v + c$
- `times`: $c \cdot v$
- `square`: $v^2$
- `relu`: $\max(0, v)$, aur theek 0 par iska slope 0 hai
- `sigmoid`: $\frac{1}{1 + e^{-v}}$
- `exp`: $e^v$

**Stage $i$ par mark ka slope** batata hai ki $v_i$ zara sa hile to $y$ uska kitna guna hilta hai, jab sirf stage $i$ ke baad ke steps asar lete hain:

$$g_i = \frac{\partial y}{\partial v_i}$$

**`chain_slopes(x, steps)` likho.** `steps` pairs `(name, c)` ki list hai. Do cheezein return karo: mark $y$, aur list $g_0, g_1, \ldots, g_k$ jisme `k + 1` slopes hain, input se lekar khud mark tak.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
