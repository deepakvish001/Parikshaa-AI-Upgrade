Ek scooter repair shop ek tree ugaata hai jo repair ka kharch batata hai. Ek node mein `n` scooters hain. `X` ka shape `(n, p)` hai: har feature ka ek column, jaise umar ya kilometre. `y` mein `n` repair kharch hain.

Trees ek doosre se alag hon, isliye shop har node ko **sirf kuch features** dekhne deti hai. Features ek shuffle kiye hue `order` mein aate hain. Node shuru se unpar chalta hai:

- Jis feature ki value saare `n` scooters ke liye ek hi hai, wo kuch nahi kaat sakta. Use chhod kar aage badhte hain aur wo **ginti mein nahi aata**.
- Baaki har feature dekha jaata hai aur ek gina jaata hai.
- `m` features dekhte hi node ruk jaata hai, ya jab order khatam ho jaaye.

Sirf dekhe hue features hi kaat sakte hain. Cut mein scooter left jaata hai jab `x <= threshold`, warna right. Ek feature ke thresholds uske column ki do padosi **alag** values ke beech ke midpoints hain. Sabse achha cut wo hai jiska **fall** sabse bada hai:

$$\text{fall} = V - \frac{n_L}{n} V_L - \frac{n_R}{n} V_R$$

$V$, $V_{L}$ aur $V_{R}$ node mein, left mein aur right mein kharch ke variance hain (squared doori ka jod, ginti se divide, `ddof = 0`), aur $n_L$, $n_R$ dono taraf ki ginti hai.

**`best_of_few(X, y, order, m)` likho.** Feature, threshold, fall, aur `order` ki kitni entries **palti gayi** return karo, chhodi hui bhi ginkar. Jo fall sabse bade se `1e-9` se kam neeche hon, wo uske barabar maane jaate hain; unmein sabse chhota feature number lo, phir sabse chhota threshold. Sabse achha fall 0 ho tab bhi wo cut hai. Agar saare features constant hon to `-1`, `0.0`, `0.0` aur `p` return karo. Inputs ko mat badalna.
