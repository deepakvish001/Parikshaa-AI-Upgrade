Ek clinic numbers ki diary rakhta hai. Har tarah ke number ke liye usne ek model chuna hai, yaani ek formula jo batata hai ki value $x$ kitni likely hai. Har model ki ek **setting** hai jo clinic ko pata nahi:

- `coin`: $x$ 1 hai (patient wapas aaya) ya 0 (nahi aaya). 1 ka chance $p$ hai, 0 ka chance $1 - p$.
- `count`: $x$ ek ghante ke patients ka whole number hai. Iska chance $\lambda^x e^{-\lambda} / x!$ hai, $\lambda \ge 0$. (Yahan $0^0 = 1$ aur $0! = 1$.)
- `wait`: $x$ intezaar ka time hai. Iski density $r e^{-r x}$ hai, $r > 0$.
- `bell`: $x$ temperature hai. Iski density $\frac{1}{\sqrt{2 \pi v}} e^{-(x - m)^2 / (2v)}$ hai, jahan $m$ centre aur $v > 0$ variance hai.

Diary ki values ek doosre par depend nahi karti. Isliye ek setting ke liye saari values ke chance (ya density) multiply karo: bada product matlab ye setting diary ko behtar samjhati hai. Product bahut chhota number hota hai, isliye hum uska natural log $L$ likhte hain:

$$L = \sum_{i=1}^{n} \log f(x_i)$$

jahan $f$ model ka chance ya density hai aur $x_1, \ldots, x_n$ values hain.

**`best_setting(kind, x)` likho.** `kind` in chaar words mein se ek hai aur `x` 1-D float array hai. Ek list return karo: wo setting jo $L$ ko sabse bada banati hai, phir wo sabse bada $L$. Setting $p$, $\lambda$ ya $r$ hai, ek number; `bell` ke liye do numbers hain, $m$ aur phir $v$. Best setting `coin` ke liye 0 ya 1 aur `count` ke liye 0 ho sakti hai; jis value ka chance 1 hai wo $L$ mein 0 jodti hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
