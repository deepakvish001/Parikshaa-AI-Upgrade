**Galti dhoondo aur starter ki class `Decoder` theek karo.** Ye chat ko token ids ke **chunks** me padhta hai aur beech me notes (keys aur values) rakhta hai. Pehle chunk ke outputs sahi hain, par doosre chunk se poori chat ek saath padhne wale run se alag aate hain. Crash nahi hota. Dono methods ke naam aur arguments wahi rehte hain.

Ek chat ke tokens pehle se aakhri tak `0, 1, 2, ...` gine jaate hain. Token `i` ki row uski embedding aur uski **place row** ka sum hai:

$$x_i = E[\text{token}_i] + \text{place}(i)$$

`place(i)` me `d` numbers hain (`d` even). $u = 0, 1, \ldots, d/2 - 1$ ke liye index $2u$ par $\sin(i / 100^{2u/d})$ aur index $2u + 1$ par $\cos(i / 100^{2u/d})$. Starter ka function `place_rows` inhe places ke kisi bhi array ke liye **sahi** nikaalta hai.

Phir $q_i = x_i W_q$, $k_j = x_j W_k$, $v_j = x_j W_v$, jahan query me `k` numbers hain:

$$o_i = \sum_{j \le i} a_{ij} v_j, \qquad a_{ij} = \frac{\exp(q_i \cdot k_j / \sqrt{k})}{\sum_{l \le i} \exp(q_i \cdot k_l / \sqrt{k})}$$

`feed(tokens)` ko agle chunk ki ids milti hain (1-D, kam se kam ek) aur wo sirf in tokens ke outputs return karta hai, shape `(c, m)`. Class ke aas paas ka program har chat ke liye naya `Decoder` banata hai, chunks order me deta hai aur har output row print karta hai.
