Ek number $X$ ki values $x_1, \dots, x_d$ ho sakti hain. Value $x_j$ ka weight $w_j$ hai, isliye uska chance $p_j = w_j / \sum_k w_k$ hai. Kisi bhi cheez ka **mean** in chances ke saath uska average hai: $\mathbb{E}[X] = \sum_j p_j x_j$.

Ek curve $f$ lo jo upar ki taraf mudta hai. Aap pehle average lekar phir $f$ laga sakte ho, ya pehle $f$ lagakar phir average le sakte ho. Doosra tareeka kabhi kam nahi deta: $\mathbb{E}[f(X)] \ge f(\mathbb{E}[X])$. Kitna zyada deta hai? Teen curves ke liye ye gap nikalo.

- Square, $f(x) = x^2$: gap hai $g_1 = \mathbb{E}[X^2] - (\mathbb{E}[X])^2$.
- Exponential, $f(x) = e^x$: ye numbers itne bade ho sakte hain ki store na hon, isliye gap natural log ke baad naapa jaata hai: $g_2 = \log \mathbb{E}[e^X] - \mathbb{E}[X]$.
- Minus natural log, $f(x) = -\log x$: gap hai $g_3 = \log(\mathbb{E}[X]) - \mathbb{E}[\log X]$.

**`order_gaps(X, w)` likho.** `X` float array hai, shape `(n, d)`: har row mein ek number $X$ ki values hain, aur sab rows ke weights ek hi hain. `w` float array hai, length `d`, jisme weights 0 ya zyada hain, aur kam se kam ek 0 se bada hai. Unka sum 1 hona zaroori nahi. Jis value ka weight 0 hai wo kabhi nahi hoti. `(n, 3)` shape ka array return karo jisme har row ke $g_1, g_2, g_3$ hon.

Values 0.01 se 1000000 tak jaati hain, aur jawab us row ke liye bhi sahi hona chahiye jisme badi values ek doosre ke bahut paas hon. Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
