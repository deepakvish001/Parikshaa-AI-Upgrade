Ek team scratch wali photos theek karne ke liye chhota network train karti hai. Wo saaf photos leti hai, jaan boojhkar un par scratch daalti hai, aur network se dobara banwati hai. Starter mein diya program loss aur output weights ka slope batata hai. Usme kuch gadbad hai:

- isse train hua network 0 ke paas ka hidden loss batata hai, par uski theek ki hui photos dekhne wale khush nahi hain;
- jin do batches ko network ek jaisa achha theek karta hai, unke loss bahut alag aa sakte hain.

**Galtiyan dhoondho aur `restore_step(X, M, fill, W, b, V, c, w)` theek karo.** Use ye karna chahiye.

`X` ki shape `(n, d)` hai: `d` pixels ki `n` saaf photos. `M` ki shape wahi hai, jahan pixel par scratch hai (**hidden**) wahan 1 aur jahan wo **visible** hai wahan 0. Hidden pixel ki jagah number `fill` aa jaata hai; network sirf yahi scratch wali photo $s$ dekhta hai. Ek photo ke liye `k` andar ke numbers aur output ye hain

$$h_j = \max\left(0,\ b_j + \sum_{p=1}^{d} s_p W_{pj}\right)$$

$$y_p = c_p + \sum_{j=1}^{k} h_j V_{jp}$$

jahan `W` ki shape `(d, k)`, `b` ki `(k,)`, `V` ki `(k, d)` aur `c` ki `(d,)` hai.

- `hidden` output aur scratch se pehle wali photo ke beech ka mean squared distance hai, batch ke saare hidden pixels par ek saath.
- `visible` wahi cheez saare visible pixels par hai.
- Batch mein kisi ek kism ka koi pixel na ho to wo mean 0 hai.
- Loss `w * hidden + (1 - w) * visible` hai, jahan `w` 0 se 1 tak hai.

`loss`, `hidden`, `visible` aur `V` ke hisaab se loss ka gradient, shape `(k, d)`, return karo. Inputs ko mat badalna.
