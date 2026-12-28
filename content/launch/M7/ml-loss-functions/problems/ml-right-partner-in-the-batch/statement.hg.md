Ek dukaan bills ki photos ko apne khate ki lines se milana chahti hai. Ek model har bill ko `A` ki ek row banata hai, doosra har khata line ko `B` ki ek row. Bill aur line **partner** hain jab unke purchase numbers barabar hon. Ek bill ki kai lines ho sakti hain, ek line ke kai bills, aur kuch ka batch mein koi partner nahi hota.

Pehle vectors ki direction milayi jaati hai, unki length nahi, temperature $\tau$ (`heat`) ke saath:

$$S_{ij} = \frac{A_i \cdot B_j}{\|A_i\| \cdot \|B_j\| \cdot \tau}$$

**Bills lines dhoondhte hain.** Jis bill $i$ ka kam se kam ek partner ho, uske partners ka set $P_i$ hai. Softmax row $i$ ki **saari** lines par liya jaata hai, aur cost uske partners par mean hai:

$$\ell_i = -\frac{1}{|P_i|} \sum_{j \in P_i} \log \frac{\exp(S_{ij})}{\sum_k \exp(S_{ik})}$$

Is direction ka loss un bills par mean hai jinka partner hai. Bina partner wale bills ki cost kuch nahi aur wo gine nahi jaate, lekin unke vectors doosri direction ke softmax mein rehte hain.

**Lines bills dhoondhti hain.** Wahi baat, roles badal kar: softmax column ke saare bills par chalta hai.

Loss dono directions ke sum ka aadha hai, aur 0 hai agar kisi ka partner na ho.

**`partner_loss(A, B, ida, idb, heat)` likho.** `A` ka shape `(n, dim)` hai, `B` ka `(m, dim)`, `ida` aur `idb` mein purchase numbers hain. Loss return karo aur do arrays: `A` aur `B` ke har number ke liye loss ka slope, **jaise wo diye gaye hain**, length hatane se pehle. Koi row poori zero nahi hai. $S$ 1000 tak bada ho sakta hai. Inputs ko mat badalna.
