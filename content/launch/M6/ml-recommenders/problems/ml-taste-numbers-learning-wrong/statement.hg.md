Star ratings ka SGD matrix factorisation theek karo. Passenger $u$ ki row $p_u$ aur magazine $i$ ki $q_i$ mein `k` numbers hain; guess $p_u \cdot q_i$. Cards (passenger $u$, magazine $i$, stars $r$) ek-ek karke kram mein seekhe jaate hain:

$$e = r - p_u \cdot q_i$$

$$p_u' = p_u + \eta \, (e \, q_i - \lambda \, p_u)$$

$$q_i' = q_i + \eta \, (e \, p_u - \lambda \, q_i)$$

$\eta$ `rate` hai, $\lambda$ `shrink`, $'$ nayi rows, aur **right side ki har cheez is card se pehle wali value hai**. Saare cards par ek pass ek round hai; har round ke baad likho

$$\text{RMSE} = \sqrt{\frac{1}{n} \sum (r - p_u \cdot q_i)^2}$$

Program ki error girti bhi hai, par ek hi card ke baad passenger ki row rule se milti hai aur magazine ki nahi, aur same start tables par doosri call pehli se alag numbers deti hai.

**`learn_tastes(passenger, magazine, stars, P, Q, rate, shrink, rounds)` theek karo.** `P`, `Q` start tables hain, 2-D float arrays, har passenger aur magazine ki ek row. **Seekhi tables aur errors ki list return karo**, har round ki ek. Start tables waisi hi rehni chahiye: tumhara function unhi arrays se **do baar** call hota hai aur doosra result print hota hai.
