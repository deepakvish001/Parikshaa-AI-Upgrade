Ek chhota network scratched photos theek karna seekhta hai. `restore_step(X, M, fill, W, b, V, c, w)` uska loss aur output weights ka slope batata hai, par usme galtiyan hain:

- isse train hua network hidden loss 0 ke paas dikhata hai, phir bhi log uski theek ki hui photos se khush nahi;
- barabar achhi tarah repair hue do batches ke loss bahut alag aa sakte hain.

**Galtiyan dhundho aur ise theek karo.** Ise ye karna chahiye.

`X`, shape `(n, d)`, mein `d` pixels wali `n` saaf photos hain. `M` ka same shape hai: jahan pixel scratched (**hidden**) hai wahan 1, jahan **visible** wahan 0. Hidden pixel ki jagah `fill` rakhte hain; network sirf ye scratched photo $s$ dekhta hai. Ek photo ke liye:

$$h_j = \max\left(0,\ b_j + \sum_{p=1}^{d} s_p W_{pj}\right)$$

$$y_p = c_p + \sum_{j=1}^{k} h_j V_{jp}$$

jahan `W` `(d, k)`, `b` `(k,)`, `V` `(k, d)`, `c` `(d,)` hai.

- `hidden`: poore batch ke saare hidden pixels par output aur saaf photo ka mean squared farak.
- `visible`: wahi saare visible pixels par.
- Jis tarah ke pixel hi na hon, uska mean 0.
- `loss` = `w * hidden + (1 - w) * visible`, jahan `w` 0 se 1 tak hai.

**`loss`, `hidden`, `visible` aur `V` ke hisaab se loss ka gradient return karo**, shape `(k, d)`. Inputs ko mat badalna.
