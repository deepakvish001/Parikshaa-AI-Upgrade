Har message aur saare messages ki milakar perplexity lautao.

Har letter ke liye wo chance rakhte hain jo model ne **sach me aaye** letter ko diya (1: pakka aur sahi; 0.01: bahut chaunka). $k$ letters me barabar andaaza utna hi achha tab hai jab

$$k = \left( \prod_{j=1}^{n} \frac{1}{r_j} \right)^{1/n}$$

chances $r_1, \dots, r_n$ ke liye. Chhota behtar; $k$ poora number hona zaroori nahi.

**`guess_sizes(chances, lengths)` likho.** `chances` 1-D float array hai jisme saare messages ke letters ek ke baad ek; `lengths` 1-D poore numbers ka array: pehle `lengths[0]` chances message ek, aur aage.

**Do cheezein return karo:** har message ka $k$ wala array, aur **saare letters ko ek lamba message** maan kar $k$.

Ek message me das hazaaron letters ho sakte hain. Inputs ko mat badalna. Aas paas ka program cases padhta hai aur results print karta hai.
