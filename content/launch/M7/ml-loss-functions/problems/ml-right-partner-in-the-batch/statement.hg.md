Aisa contrastive loss aur uske slopes nikaalo jo bill vectors ko khata-line vectors se dono directions mein milata hai.

**`partner_loss(A, B, ida, idb, heat)` likho.**

- `A`: shape `(n, dim)`, har bill ki ek row. `B`: shape `(m, dim)`, har khata line ki ek row.
- `ida`, `idb`: unke purchase numbers. Numbers barabar hon to bill aur line **partner** hain. Ek row ke kai partners ho sakte hain, ya koi nahi.
- `heat`: temperature $\tau$.

Directions milao, lengths nahi:

$$S_{ij} = \frac{A_i \cdot B_j}{\|A_i\| \cdot \|B_j\| \cdot \tau}$$

**Bills lines dhoondhte hain.** Jis bill $i$ ka kam se kam ek partner ho, uske partners ka set $P_i$ hai. Softmax row $i$ ki **saari** lines par hai, aur cost partners par mean hai:

$$\ell_i = -\frac{1}{|P_i|} \sum_{j \in P_i} \log \frac{\exp(S_{ij})}{\sum_k \exp(S_{ik})}$$

Is direction ka loss un bills par mean hai jinka partner hai. Baaki bills ki cost kuch nahi aur wo gine nahi jaate, lekin unke vectors doosri direction ke softmax mein rehte hain.

**Lines bills dhoondhti hain.** Wahi baat, roles badal kar: softmax column ke saare bills par chalta hai.

Loss dono directions ke sum ka aadha hai, aur 0 hai agar kisi ka partner na ho.

**Return karo** loss aur do arrays: `A` aur `B` ke har number ke liye loss ka slope, **jaise wo diye gaye hain**, length hatane se pehle. Koi row poori zero nahi hai. $S$ 1000 tak bada ho sakta hai. Inputs ko mat badalna.
