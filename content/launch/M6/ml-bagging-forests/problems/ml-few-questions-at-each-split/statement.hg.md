Ek tree node ka best split nikaalo jab wo **sirf kuch features** dekh sakta hai, random forest ki tarah.

`X` ka shape `(n, p)` hai, `y` mein `n` costs. Features shuffled `order` mein aate hain; node shuru se unpar chalta hai:

- Saari `n` rows mein same value wala feature kaat nahi sakta. Wo chhod diya jaata hai aur **gina nahi jaata**.
- Har doosra feature dekha jaata hai aur ek gina jaata hai.
- `m` features dekhne par, ya order khatam hone par, node ruk jaata hai.

Sirf dekhe hue features kaat sakte hain. Cut row ko left bhejta hai jab `x <= threshold`, warna right. Feature ke thresholds uske column ki padosi **alag** values ke beech ke midpoints hain. Best cut ki **fall** sabse badi hoti hai:

$$\text{fall} = V - \frac{n_L}{n} V_L - \frac{n_R}{n} V_R$$

$V$, $V_{L}$, $V_{R}$ node, left aur right ke costs ke variances hain (`ddof = 0`), aur $n_L$, $n_R$ ginti.

**`best_of_few(X, y, order, m)` likho.** **Feature, threshold, fall, aur `order` ki kitni entries palti gayin** (chhodi hui bhi) **return karo**. Sabse badi se `1e-9` se kam neeche wali falls uske barabar; unme sabse chhota feature number, phir sabse chhota threshold. 0 ki best fall bhi cut hai. Saare features constant hon to `-1`, `0.0`, `0.0` aur `p` return karo. Inputs mat badalna.
