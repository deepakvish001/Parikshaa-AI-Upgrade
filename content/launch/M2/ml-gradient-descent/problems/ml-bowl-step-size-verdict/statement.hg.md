Ek weight $x$ wale model ka loss ek katore jaisa hai:

$$f(x) = a \, (x - c)^2$$

Uska tala $c$ par hai, aur $a > 0$ batata hai ki wo kitna khada hai. Hum `start` se shuru karte hain aur slope $f'(x)$ ke ulte kadam lete hain, har kadam usi `rate` ke saath:

$$x_{\text{new}} = x - \text{rate} \cdot f'(x)$$

Training se pehle hum jaanna chahte hain ki kai alag rates mein se har ek kya karega. $x$ se tale tak ka **distance** dekho, aur ye ki hum tale ki kis **side** par hain. Agar start tale par nahi hai, to har kadam ek hi kaam karta hai, aur us kaam ka naam hai:

- `crawls`: side wahi, aur distance apne daswe hisse se kam ghatta hai.
- `glides`: side wahi, aur distance apne daswe hisse jitna ya usse zyada ghatta hai.
- `lands`: ek hi kadam theek tale par pahuncha deta hai.
- `bounces`: side badalti hai aur distance ghatta hai.
- `swings`: side badalti hai aur distance utna hi rehta hai.
- `escapes`: side badalti hai aur distance badhta hai.

Naam sirf `a` aur rate par nirbhar hai, isliye `start` khud tala ho tab bhi naam do. Yahan `0.000000001` se kam farq wale do numbers barabar maane jaate hain.

**`try_rates(a, c, start, rates, k)` likho.** `rates` 1-D float array hai aur `k` ek poora number, jo bada ho sakta hai. `rates` jitni length ki do cheezein return karo: naamon ki list, aur theek `k` kadam ke baad ki jagah $x$ ka float array. Jab wo jagah `c` se `1000000` se zyada door ho, to wahan `np.inf` rakho. Start tale par ho to wo har rate ke liye tale par hi rehta hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
