Transformer ka ek **decoder** block banao jo **encoder** ke notes dekhte hue translation likhta hai.

Batch me `B` letters hain. `(B, T, d)` shape ka `Y` ab tak likhe words rakhta hai; `(B, S, d)` shape ka `notes` encoder ki rows. `notes[b]` ki sirf pehli `lens[b]` rows asli hain; baaki bharti hai aur uska koi asar nahi hona chahiye.

Teeno hisson me se har ek table ki saaf copy padhta hai aur apna result table me jodta hai:

1. $Y \leftarrow Y + \text{attend}(\text{norm}(Y), \text{norm}(Y))$, matrices `sq, sk, sv, so` ke saath. Word `t` sirf likhe words `0..t` dekh sakta hai.
2. $Y \leftarrow Y + \text{attend}(\text{norm}(Y), \text{notes})$, `cq, ck, cv, co` ke saath. Ye **cross-attention** hai: sawaal writer se, keys aur values notes se. Word `t` apne letter ke saare asli notes dekh sakta hai. Notes jaise hain waise use hote hain, bina `norm`.
3. $Y \leftarrow Y + \max(0,\ \text{norm}(Y)\, F_1)\, F_2$, jahan `f1` ki shape `(d, m)` aur `f2` ki `(m, d)` hai.

**norm** `d` numbers ki har row par alag chalta hai: $(x - \text{mean}) / \sqrt{\text{var} + 10^{-5}}$, jahan variance `d` se bhaag hota hai. Isme koi seekha number nahi.

**attend(x, z)** $Q = x W_q$, $K = z W_k$, $V = z W_v$ nikaalta hai aur `d` columns ko order me `heads` barabar tukdon me kaat ta hai. Har head me $k = d / \text{heads}$ columns hain aur wo $\text{softmax}(Q K^\top / \sqrt{k})\, V$ deta hai, softmax unhi rows par jinhe wo dekh sakta hai. Heads ke results phir saath saath rakhe jaate hain aur $W_o$ se guna hote hain. Saari attention matrices `(d, d)` shape ki hain; bias nahi.

**`writer_block(Y, notes, lens, heads, W)` likho.** `lens` `(B,)` shape ka whole-number array hai; `W` upar wale naamon wali das matrices ki dictionary. Nayi table return karo, shape `(B, T, d)`. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
