Ek sorting office chitthiyon ko ek bhasha se doosri bhasha mein badalta hai. Ek clerk, **encoder**, poori chitthi padh chuka hai aur notes chhod gaya hai: source ke har shabd ke liye `d` numbers ki ek row. Doosra clerk, **decoder**, nayi chitthi shabd dar shabd likhta hai. Tumhe decoder ka ek block banana hai.

Ek batch mein `B` chitthiyan hain. `Y`, shape `(B, T, d)`, mein ab tak likhe shabd hain; `notes`, shape `(B, S, d)`, mein encoder ki rows. `notes[b]` ki sirf pehli `lens[b]` rows asli hain; baaki filler hai aur uska koi asar nahi hona chahiye.

Block ke teen hisse hain. Har hissa table ki saaf ki hui copy padhta hai aur apna result table mein jodta hai:

1. $Y \leftarrow Y + \text{attend}(\text{norm}(Y), \text{norm}(Y))$, matrices `sq, sk, sv, so` ke saath. Shabd `t` sirf likhe hue shabd `0..t` dekh sakta hai.
2. $Y \leftarrow Y + \text{attend}(\text{norm}(Y), \text{notes})$, `cq, ck, cv, co` ke saath. Ye **cross-attention** hai: sawaal likhne wale se aate hain, keys aur values notes se. Shabd `t` apni chitthi ke saare asli notes dekh sakta hai. Notes jaise hain waise hi kaam aate hain, bina `norm` ke.
3. $Y \leftarrow Y + \max(0,\ \text{norm}(Y)\, F_1)\, F_2$, jahan `f1` ka shape `(d, m)` hai aur `f2` ka `(m, d)`.

**norm** `d` numbers ki har row par alag se chalta hai: $(x - \text{mean}) / \sqrt{\text{var} + 10^{-5}}$, jahan variance `d` se divide hota hai. Isme koi seekha hua number nahi hai.

**attend(x, z)** $Q = x W_q$, $K = z W_k$, $V = z W_v$ nikaalta hai aur `d` columns ko kram se `heads` barabar tukdon mein kaatta hai. Har head ke paas $k = d / \text{heads}$ columns hain aur wo $\text{softmax}(Q K^\top / \sqrt{k})\, V$ deta hai; softmax un rows par hai jinhe wo dekh sakta hai. Heads ke results phir se saath saath rakhe jaate hain aur $W_o$ se guna hote hain. Saari attention matrices ka shape `(d, d)` hai; bias kahin nahi hai.

**`writer_block(Y, notes, lens, heads, W)` likho.** `lens` shape `(B,)` ka whole-number array hai; `W` ek dictionary hai jisme upar wale naamon se das matrices hain. Nayi table return karo, shape `(B, T, d)`. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
