Us function mein **bug dhoondho** jo linear model ka mean squared loss aur sabse bada miss batata hai.

Row $i$ ka guess hai

$$\hat{y}_i = \sum_{j} x_{ij} w_j + b$$

$y_i$ asli value ho to `price_loss` ko do numbers return karne chahiye:

$$\text{loss} = \frac{1}{n} \sum_{i} (\hat{y}_i - y_i)^2 \qquad \text{worst} = \max_i |\hat{y}_i - y_i|$$

Tester ne aise weights daale jo **har value bilkul sahi** guess karte hain. Report `0` aur `0` honi chahiye, lekin bada loss dikhta hai. Ek row ke saath hamesha sahi hai. Kuch asli data par loss jitna hona chahiye usse **chhota** bhi aata hai.

**Dhoondho kya galat hai aur `price_loss(x, w, b, truth)` theek karo.** `x` ka shape `(n, k)`, `w` ka `(k, 1)` hai, `b` float hai aur `truth` ka shape `(n,)`. Loss aur sabse bada miss return karo. Inputs ko mat badalna. Function ke aas paas ka reading aur printing sahi hai.
