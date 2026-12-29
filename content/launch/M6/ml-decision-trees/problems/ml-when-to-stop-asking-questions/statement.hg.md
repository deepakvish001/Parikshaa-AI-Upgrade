Jis tree node ka best sawaal pata hai, uske liye tay karo ki split kyun rokna hai, ya split karna hai.

Dher `i` `depth[i]` par hai (upar 0), `rows[i]` bills aur mixedness `mix[i]` (0 matlab sab ek jaise). Uska sawaal `left_rows[i]` bills left aur baaki right bhejta, mixedness `left_mix[i]` aur `right_mix[i]`. Dukaan mein `total` bills hain. Dher aur uske hisson ke $n$, $n_L$, $n_R$ ke saath:

$$\text{fall} = \frac{n}{\text{total}} \left( \text{mix} - \frac{n_L}{n} \cdot \text{mix}_L - \frac{n_R}{n} \cdot \text{mix}_R \right)$$

**Isi kram mein** check karo; pehla sach wala reason hai:

1. `mix` theek 0 hai;
2. depth `max_depth` ya zyada;
3. `min_rows` se kam bills;
4. do hisson mein chhote mein `min_part` se kam bills;
5. `fall` `min_fall` se chhota: tabhi roko jab `fall < min_fall - 1e-9`.

Koi sach na ho to reason 0 aur sawaal poocha jaata hai.

**`why_stop(depth, rows, left_rows, mix, left_mix, right_mix, total, max_depth, min_rows, min_part, min_fall)` likho.** Pehle chhe `m` lambai ke 1-D arrays, baaki single numbers. `m` lambai ke **do arrays return karo**: reason (0 se 5) aur **har** dher ka `fall`, roke hue bhi. Inputs mat badalna.
