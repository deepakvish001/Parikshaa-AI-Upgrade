Phone ka ek chhota model bade model se seekhta hai. Har item ke liye bade model, yaani **teacher**, ne chances ki ek row save ki hai. 0.70, 0.28, 0.02 jaisi row label se zyada batati hai: doosra jawab lagbhag sahi tha. Kuch saved chances bilkul 0 hain.

Student logits $s$ deta hai. Do losses mix hote hain.

**Hard loss.** Rows par $-\log p_y$ ka mean, jahan $p$, $s$ ka softmax hai aur $y$ label.

**Soft loss.** Pehle dono taraf ko temperature $T$ se garam karte hain. Student ke warm chances $u$, $s / T$ ka softmax hain. Teacher ke logits ab nahi hain, isliye uske chances $c_j$ ko seedhe garam karte hain, aur 0 chance 0 hi rehta hai:

$$v_j = \frac{c_j^{1/T}}{\sum_i c_i^{1/T}}$$

Soft loss, $T^2$ guna rows par $v$ se $u$ ki doori ka mean hai (iska naam **KL divergence** hai), jahan $v_j = 0$ wala term 0 gina jaata hai:

$$KL = \sum_j v_j \cdot \log \frac{v_j}{u_j}$$

$$\text{total} = (1 - \text{mix}) \cdot \text{hard} + \text{mix} \cdot \text{soft}$$

**`student_loss(logits, teacher, labels, heat, mix)` likho.** `logits` aur `teacher` ka shape `(n, k)` hai, `heat` hi $T$ hai. Chaar cheezein return karo: hard, soft, total, aur ek `(n, k)` array jisme har student logit ke liye `total` ka slope ho. Factor $T^2$ soft loss aur uske slope, dono ka hissa hai. Logits size mein 1000 tak ho sakte hain. Inputs ko mat badalna.
