**Har case me `x² - D·y² = s` ka k-th sabse chhota solution dhoondho jisme `x > 0` aur `y > 0` poore numbers hon**, jahan `s = 1` ya `s = -1` hai.

- Solutions `x` ke hisaab se order me hain.
- Numbers bahut bade ho sakte hain, isliye `x` aur `y` modulo `1000000007` (bhag ke baad remainder) print karo.
- Koi solution hi na ho to `-1` print karo. Agar ek bhi hai to anant solutions hote hain.

Iske peeche: `y` by `y` paudhon wale `D` square plots ko `x` by `x` ke ek square me lagana hai, jisme `s` paudhe zyada ya kam lagte hain: `x · x - D · y · y = s`.

Function `farmPlots(D, s, k)` likho (Python aur C me: `farm_plots`) jo `x` aur `y` modulo `1000000007` lautaye, ya dono ke liye `-1`.
