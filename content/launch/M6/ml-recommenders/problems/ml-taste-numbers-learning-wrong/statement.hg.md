Ek ferry mein chhota sa reading room hai. Passengers uski magazines ko stars dete hain, aur crew kuch **pasand ke numbers** seekhna chahta hai: har passenger $u$ ke liye `k` numbers ki row $p_u$ aur har magazine $i$ ke liye `k` numbers ki row $q_i$. Rating ka andaza $p_u \cdot q_i$ hai, yaani dono rows ke products ka sum.

Numbers card dar card seekhe jaate hain, diye gaye kram mein. Ek card (passenger $u$, magazine $i$, stars $r$) ke liye crew ki notebook kehti hai:

$$e = r - p_u \cdot q_i$$

$$p_u' = p_u + \eta \, (e \, q_i - \lambda \, p_u)$$

$$q_i' = q_i + \eta \, (e \, p_u - \lambda \, q_i)$$

Yahan $\eta$ `rate` hai, $\lambda$ `shrink` hai, aur $'$ ka nishaan nayi rows ke liye hai. **Daayein taraf sab kuch is card se pehle ki value hai.** Saare cards par ek baar jaana ek round hai. Har round ke baad crew us waqt ke numbers se saare cards ka error likhta hai:

$$\text{RMSE} = \sqrt{\frac{1}{n} \sum (r - p_u \cdot q_i)^2}$$

Editor wale program ko yahi karna chahiye, aur uska error girta bhi hai. Par kuch gadbad hai. Ek hi card ke baad passenger ki row notebook se milti hai aur magazine ki row nahi milti. Aur jab function ko unhi start tables ke saath doosri baar bulate hain, to wo pehli baar se alag numbers return karta hai.

**`learn_tastes(passenger, magazine, stars, P, Q, rate, shrink, rounds)` theek karo.** `P` aur `Q` start tables hain, 2-D float arrays, har passenger ki ek row aur har magazine ki ek row. Seekhe hue tables aur errors ki list return karo, har round ka ek error. Start tables waise hi rehne chahiye: aas paas ka program function ko unhi arrays ke saath **do baar** bulata hai aur doosra result print karta hai.
