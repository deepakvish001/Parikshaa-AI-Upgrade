Akola ke paas kapaas ke kisaanon ka ek app "keeda" ya "keeda nahi" nahi bolta. Wo 0 se 1 tak ka **chance** `p` deta hai ki is hafte bollworm aayega. Baad mein kisaan `y` likhta hai: aaya to 1, nahi to 0. Ye chances kitne achhe the? Do keematein aam hain, aur dono mein chhoti behtar hai.

**Brier score** $n$ rows par farq ke square ka mean hai:

$$\text{Brier} = \frac{1}{n} \sum_{i} (p_i - y_i)^2$$

**Log loss** dekhta hai ki jo sach mein hua, use app ne kitna chance diya tha. Pehle har $p_i$ ko `eps` se `1 - eps` tak ki range mein clip karte hain; result ko $c_i$ kaho. $y_i$ 1 ho to $q_i$ hai $c_i$, aur $y_i$ 0 ho to $1 - c_i$. Natural logarithm ke saath:

$$\text{log loss} = \frac{1}{n} \sum_{i} -\log q_i$$

**`price_of_chances(prob, happened, eps)` likho.** `prob` 1-D float array hai aur `happened` 0 aur 1 ka 1-D array. Teen cheezein return karo: log loss, Brier score (clip karne se **pehle** wale chances se), aur us row ka index, 0 se, jiska log loss sabse zyada hai.

Do rows tie hain jab unke $q$ ka farq `0.000000001` se kam ho; tab **sabse chhota** index jeetta hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
