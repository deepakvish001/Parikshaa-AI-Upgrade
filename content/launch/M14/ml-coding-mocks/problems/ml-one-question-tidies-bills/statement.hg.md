**Interviewer:** "Bijli office `n` gharon ko jaanta hai. Har ghar ke `d` numbers hain, jaise kamre aur pankhe, aur pichhle mahine ka bill. Main **ek** haan ya na wala sawaal pooch sakta hoon: kya is ghar ka column `c` zyada se zyada `h` hai? Haan wale ghar left jaate hain, baaki right. Kaunsa sawaal dono groups ke andar ke bills ko sabse paas paas rakhta hai?"

$m$ bills ke group mein mean $\bar{y}$ ho, to spread hai

$$\text{Var} = \frac{1}{m} \sum_{i} (y_i - \bar{y})^2$$

Jo sawaal $n_L$ ghar left aur $n_R$ ghar right bhejta hai, usse spread itna girta hai

$$\text{fall} = \text{Var}(\text{all}) - \frac{n_L}{n} \text{Var}(\text{left}) - \frac{n_R}{n} \text{Var}(\text{right})$$

Sawaal tab allowed hai jab

- `h` do **alag** values ke theek beech mein ho, jo column `c` ko sort karne par saath saath khadi hain, aur
- har side ko kam se kam `leaf` ghar milen.

**`best_question(x, y, leaf)` likho.** `x` shape `(n, d)` ka float array hai aur `y` mein `n` bills hain. Sabse achhe allowed sawaal ka column (ginti 0 se), threshold `h` aur fall return karo.

Jo fall sabse bade fall se zyada se zyada `0.0000001` kam ho, wo uske barabar maana jaata hai. Barabar walon mein sabse chhota column lo, phir sabse chhota `h`. Agar koi sawaal allowed nahi, ya sabse bada fall `0.0000001` se upar nahi, to `-1, 0.0, 0.0` return karo. Inputs ko mat badalna.
