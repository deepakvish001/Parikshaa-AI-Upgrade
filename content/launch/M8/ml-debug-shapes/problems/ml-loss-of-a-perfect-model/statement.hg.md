Ek lab chhota model train karti hai jo `n` mandiyon mein kal ka pyaaz ka daam guess karta hai. Har mandi ke `k` numbers hain (baarish, truck, stock). Mandi $i$ ka guess hai

$$\hat{y}_i = \sum_{j} x_{ij} w_j + b$$

Yahan $x_{ij}$ mandi $i$ ka number $j$ hai, $w_j$ number $j$ ka weight hai aur $b$ ek fixed jod hai. $y_i$ asli daam hai, to `price_loss` ko do numbers return karne chahiye:

$$\text{loss} = \frac{1}{n} \sum_{i} (\hat{y}_i - y_i)^2 \qquad \text{worst} = \max_i |\hat{y}_i - y_i|$$

Ek tester ne aise weights daale jo **har daam bilkul sahi** guess karte hain. Report mein `0` aur `0` aana chahiye, par bada loss dikhta hai. Sirf ek mandi ho to report hamesha sahi hoti hai. Kuch asli data par loss jitna hona chahiye usse **chhota** bhi aa jaata hai.

Program bina error ke chalta hai. **Galti dhoondo aur `price_loss(x, w, b, truth)` ko theek karo.** `x` ki shape `(n, k)` hai, `w` ki shape `(k, 1)`, `b` float hai aur `truth` ki shape `(n,)`. Loss aur sabse badi galti return karo. Inputs ko mat badalna. Function ke aas paas ka padhna aur print karna sahi hai.
