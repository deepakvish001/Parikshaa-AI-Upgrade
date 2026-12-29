Attention scores me ek seekha hua **bias** jodo, is par ki key query se kitni door hai, har distance ki jagah distances ki ranges (**boxes**) use karke. Paas wali distances ko apna apna box milta hai; door wali chaude boxes share karti hain.

Query ki seat `q` hai, key ki `k`. Distance `r = |k - q|` hai. Har taraf `c` boxes hain, in whole-number rules se numbered:

- `r < e` ho to box `r` hi hai;
- box `e + j`, `j = 0, 1, 2, ...` ke liye, `e * g^j` se `e * g^(j+1) - 1` tak ki distances rakhta hai;
- aakhri box, `c - 1`, usse aur door wali har distance bhi leta hai.

Same seat ya **peeche** wali key (`k ≤ q`) ye box number `b` use karti hai. **Aage** wali key (`k > q`) `c + b` use karti hai. To boxes 0 se `2c - 1` tak chalte hain.

Boxes ki table `R` ho, to head `h` apne score me apna bias jodta hai aur phir keys par softmax leta hai (exponentials bhaag unka sum):

$$W_{h,i,j} = \frac{\exp(S_{h,i,j} + B_{h,\,R_{i,j}})}{\sum_{u=1}^{m} \exp(S_{h,i,u} + B_{h,\,R_{i,u}})}$$

**`boxed_weights(S, qpos, kpos, B, e, g)` likho.** `S` ki shape `(H, n, m)` hai: `H` heads, `n` queries, `m` keys. `qpos`, shape `(n,)`, aur `kpos`, shape `(m,)`, int64 seats hain, kisi bhi order me. `B` ki shape `(H, 2c)` hai. `S` aur `B` float64 hain; `e` aur `g` whole numbers. **Return karo** int64 table `R`, shape `(n, m)`, aur weights `W`, shape `(H, n, m)`. Box ke bilkul kinare wali distance sahi box me jaani chahiye. Scores 1000 tak bade ho sakte hain.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
