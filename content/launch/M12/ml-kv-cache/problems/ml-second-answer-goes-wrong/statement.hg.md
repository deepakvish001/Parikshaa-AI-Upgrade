Ek chhota decoder chat ko token ids ke **chunks** mein padhta hai aur unke beech notes (keys aur values) rakhta hai. Team batati hai: *pehle chunk ke outputs hamesha sahi hote hain, par doosre chunk se wo us run se alag aate hain jo poori chat ek saath padhta hai.* Program crash nahi karta.

**Pata karo kya galat hai aur starter ki class `Decoder` ko theek karo.** Uske dono methods ke naam aur arguments wahi rahenge.

Outputs aise hone chahiye. Ek chat ke tokens pehle se aakhri tak `0, 1, 2, ...` gine jaate hain. Token `i` ki row uski embedding aur uski **place row** ka sum hai:

$$x_i = E[\text{token}_i] + \text{place}(i)$$

`place(i)` mein `d` numbers hain (`d` even hai). $u = 0, 1, \ldots, d/2 - 1$ ke liye index $2u$ par $\sin(i / 100^{2u/d})$ aur index $2u + 1$ par $\cos(i / 100^{2u/d})$ hai. Starter ka function `place_rows` places ke kisi bhi array ke liye inhe **sahi** nikalta hai.

Phir $q_i = x_i W_q$, $k_j = x_j W_k$ aur $v_j = x_j W_v$ ke saath, jahan query mein `k` numbers hain:

$$o_i = \sum_{j \le i} a_{ij} v_j, \qquad a_{ij} = \frac{\exp(q_i \cdot k_j / \sqrt{k})}{\sum_{l \le i} \exp(q_i \cdot k_l / \sqrt{k})}$$

`feed(tokens)` ko agle chunk ke ids milte hain (1-D, kam se kam ek) aur wo sirf inhi tokens ke outputs return karta hai, shape `(c, m)`. Class ke aas paas ka program har chat ke liye naya `Decoder` banata hai, chunks ko order mein deta hai aur har output row print karta hai.
