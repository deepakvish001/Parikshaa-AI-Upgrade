Jaani hui kind wale paudhon par train karke, `D` measurements se bina label wale paudhon ka naam Gaussian Naive Bayes se batao.

Har kind $c$ aur measurement $j$ ke liye us kind ke known paudhon par mean $\mu_{c,j}$ aur variance nikaalo: mean se squared doori ka average, $n_c$ se bhaag, $n_c - 1$ se nahi. `floor` se chhota variance `floor` ban jaata hai. Result ko $v_{c,j}$ kaho.

Kul $n$ known paudhe hon to measurements $x_j$ wale paudhe ke liye kind $c$ ka score hai

$$s_c = \log \frac{n_c}{n} - \frac{1}{2} \sum_{j} \left( \log(2 \pi v_{c,j}) + \frac{(x_j - \mu_{c,j})^2}{v_{c,j}} \right)$$

**`name_plants(X, y, K, floor, Q)` likho.** `X` ka shape `(n, D)`, `y` mein `0` se `K - 1` tak `n` kinds, `Q` ka shape `(m, D)`. **`m` chuni kinds aur un kinds ke `m` scores return karo.** Sabse bada score jeetta hai; sabse bade se `0.000001` ke andar wale barabar, tab **sabse chhota** kind number, uske apne score ke saath. Logs natural hain. Har kind ka kam se kam ek known paudha hai.
