Platform par ek microphone poore din chalta hai, aur ek recurrent network har step par shor ka level guess karta hai. Poore din mein slope ko peeche bhejna bahut memory leta hai. Isliye din ko `k` steps ke **chunks** mein kaata jaata hai, aur slope chunks ke beech ki border kabhi paar nahi karta.

Har row ke liye, $h_0 = 0$ aur $t = 1..T$ ke saath:

$$h_t = \tanh(x_t W + h_{t-1} U + b), \quad o_t = h_t \cdot v, \quad L = \frac{1}{2} \sum_{i,t} (o_{i,t} - y_{i,t})^2$$

Pehla chunk steps 1 se `k` hai, agla `k+1` se `2k`, aise hi aage; aakhri chhota ho sakta hai. **Aage jaate hue kuch nahi kat-ta**: chunk ke ant ki state agle chunk ko waisi hi di jaati hai. **Peeche aate hue** agla chunk is mili hui state ko ek **fixed number** maanta hai: wo nahi poochta ki state kaise bani. Saare chunks ke liye weights wahi rehte hain.

*Cut gradient* $G_k$ saare chunks par, is niyam ke saath, `U` ke liye chunk ke loss ke slope ka sum hai. *Full gradient* $G$ `U` ke liye $L$ ka aam slope hai, bina kisi cut ke.

**`cut_blame(X, Y, W, U, b, v, k)` likho.** Shapes: `X (N, T, D)`, `Y (N, T)`, `W (D, H)`, `U (H, H)`, `b (H,)`, `v (H,)`. `(H, H)` shape ka $G_k$ aur gap return karo

$$\text{gap} = \frac{\|G_k - G\|}{\|G\|}$$

jahan $\|\cdot\|$ saari entries ke squares ke sum ka square root hai. Agar $G$ poora zeros hai, to gap 0 hai. Inputs ko mat badalna. Steps par loop chalao, rows par nahi.
