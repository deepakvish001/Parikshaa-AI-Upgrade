Ek traffic camera ek baar mein thodi si tasveerein bhejta hai, par views ke pairs se seekhna tab behtar hota hai jab compare karne ke liye bahut saare **anjaan** hon. Isliye purani tasveeron ke jawab `Q` slots ki ek ring mein rakhe jaate hain aur phir se use hote hain. Ye tabhi chalega jab unhe banane wala model dheere dheere badle.

Do models hain, dono shape `(D, d)` ki ek table. **Asker** $A$ ko train kiya jaata hai. **Keeper** $B$ $A$ ki copy se shuru hota hai aur dheere dheere uske peeche chalta hai. `S` steps mein se har ek mein `n` tasveerein aati hain, har ek ke do views, `left[s]` aur `right[s]`, dono shape `(n, D)`. Ek step ye karta hai, isi kram mein:

**1. Padho.** Tasveer `b` ke liye $u_b = \text{left}_b \, A$ aur $q_b = u_b / \|u_b\|$. Uski **key** $k_b$ hai $\text{right}_b \, B$, isi tarah unit length ki banayi hui.

**2. Loss.** $q_b$ ko uski apni key se aur ring mein abhi rakhi saari keys $r$ se compare karo (sirf bhare slots, aur baaki nayi keys nahi). Step ka loss `n` tasveeron par $\ell_b$ ka mean hai, natural log ke saath:

$$\ell_b = -\log \frac{e^{q_b \cdot k_b / T}}{e^{q_b \cdot k_b / T} + \sum_{r} e^{q_b \cdot r / T}}$$

**3. Seekho.** $p_b$ apni key ka share hai (upar wala fraction) aur $p_{br}$ ring ki key $r$ ka share. Tab

$$e_b = \frac{1}{T}\left(p_b k_b + \sum_{r} p_{br} r - k_b\right), \qquad G = \frac{1}{n} \sum_{b} \text{left}_b^{\top} \, \frac{e_b - (e_b \cdot q_b) \, q_b}{\|u_b\|}$$

aur $A \leftarrow A - lr \cdot G$. Yahan $\text{left}_b^{\top}$ `D` numbers ka column hai aur fraction `d` numbers ki row. Keys mein koi gradient nahi jaata.

**4. Peeche chalo.** $B \leftarrow m \cdot B + (1 - m) \cdot A$, naye $A$ ke saath.

**5. Rakho.** `n` nayi keys ek ke baad ek ring mein jaati hain, tasveeron ke kram mein. Sabse pehli key slot 0 mein jaati hai, har agli key agle slot mein, aur slot `Q - 1` ke baad phir slot 0 aata hai. Key wahan rakhi cheez ko hata deti hai. `n` `Q` se bada ho sakta hai.

Jo row unit length banne se pehle `0.000000000001` se chhoti ho, wo zeros ki row ban jaati hai; agar $u_b$ ke saath aisa ho, to tasveer `b` $G$ mein kuch nahi jodti par `n` mein gini jaati hai.

**`train_with_ring(A, left, right, Q, m, lr, T)` likho.** `left` aur `right` ki shape `(S, n, D)` hai. `S` losses, ant mein ring shape `(Q, d)` ke array ki tarah (jo slots kabhi nahi bhare unmein zeros), aur wo slot jahan agli key jaati, return karo. Inputs ko mat badalna.
