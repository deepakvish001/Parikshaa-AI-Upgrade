Ek plant nursery ke kuch gamlon ke label kho gaye hain. Maali ne jin paudhon ki kism pata hai unpar `D` cheezein naapi hain (patti ki lambai, height, …), aur ab anjaan paudhon ko naapta hai.

Har kism $c$ aur har naap $j$ ke liye us kism ke jaane hue paudhon par mean $\mu_{c,j}$ aur variance nikalo. Variance matlab mean se squared doori ka mean: paudhon ki ginti $n_c$ se divide karo, $n_c - 1$ se nahi. Agar koi variance `floor` se kam ho, to uski jagah `floor` lo. Jo mile use $v_{c,j}$ kaho.

Kul $n$ jaane hue paudhe hain. Jis paudhe ke naap $x_j$ hain, uske liye kism $c$ ka score hai

$$s_c = \log \frac{n_c}{n} - \frac{1}{2} \sum_{j} \left( \log(2 \pi v_{c,j}) + \frac{(x_j - \mu_{c,j})^2}{v_{c,j}} \right)$$

**`name_plants(X, y, K, floor, Q)` likho.** `X` ki shape `(n, D)` hai, `y` mein `n` kismein hain, `0` se `K - 1` tak, aur `Q` ki shape `(m, D)` hai. `m` chuni hui kismein aur unke `m` scores return karo. Sabse bada score jeetta hai; jo scores sabse bade se `0.000001` ke andar hain wo barabar maane jaate hain, aur tab **sabse chhota** kism number chuna jaata hai, apne score ke saath. Log natural hain. Har kism ka kam se kam ek jaana hua paudha hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
