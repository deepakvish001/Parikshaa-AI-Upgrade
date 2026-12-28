Neeche ek chhote paper ka method section hai jo detector ke boxes saaf karne ke teen tareekon ki tulna karta hai. **Teeno banao, aur wo score table bhi jo unki tulna karti hai.**

### Setup

Detector har image ke liye $n$ boxes deta hai, aur har box ke liye $C$ classes mein se har ek ka ek score. Box chaar whole numbers `x1 y1 x2 y2` hai, uske pehle aur aakhri pixel ka column aur row, jo box ke andar hi hain. Isliye uski width $x_2 - x_1 + 1$ hai, height $y_2 - y_1 + 1$, aur area in dono ka product. Do boxes ka overlap wo area hai jo dono mein hai, bata wo area jo dono milkar dhakte hain:

$$o(A, B) = \frac{\text{area}(A \cap B)}{\text{area}(A) + \text{area}(B) - \text{area}(A \cap B)}$$

### Method

Safai har image aur har class ke liye alag chalti hai, hamesha saare $n$ boxes par us class ke scores ke saath. Pehle wo boxes hatao jinka score `floor` se kam hai. Phir jab tak koi box bacha ho, ye dohrao:

1. **Is pal** sabse zyada score wala box chuno. Score barabar ho to chhota row number jeetta hai. Ye is score ke saath ek detection hai.
2. Har intezaar karte box ka score $f(o)$ se guna karo, jahan $o$ abhi chune hue box ke saath uska overlap hai.
3. Wo intezaar karte boxes hatao jinka score ab `floor` se kam hai.

Teeno methods mein sirf $f$ alag hai. Number `value` pehle do ke liye overlap ki limit hai aur teesre ke liye width:

- `hard`: $o \ge \text{value}$ ho to $f(o) = 0$, warna 1.
- `linear`: $o \ge \text{value}$ ho to $f(o) = 1 - o$, warna 1.
- `gauss`: har box ke liye $f(o) = \exp(-o^2 / \text{value})$.

### Kya report hota hai

Match limit $\tau$ par ek class ki **average precision** saari images ko milakar nikalti hai:

1. Saari images se us class ki detections ek list mein rakho, sabse zyada score pehle. Score barabar ho to chhota image number pehle, phir chhota row number.
2. List mein upar se neeche jao. Detection apni image mein apni class ke un true boxes ko dekhti hai jo **abhi tak liye nahi gaye**, aur sabse zyada overlap wala dhoondhti hai (overlap barabar ho to chhota truth number). Wo overlap kam se kam $\tau$ ho to detection hit hai aur true box le liya jaata hai. Warna wo miss hai.
3. $r$ detections ke baad precision $p_r$ ab tak ke hits bata $r$ hai. Saari images mein class ke $G$ true boxes hon to

$$\text{AP} = \frac{1}{G} \sum_{r \text{ is a hit}} \ \max_{r' \ge r} p_{r'}$$

yaani sum sirf un $r$ par hai jo hit hain. Jin classes ka ek bhi true box nahi, wo chhod di jaati hain. Har $\tau$ ke liye table baaki classes par AP ka mean dikhati hai.

**Teen functions likho:**

- `overlaps(A, B)`: shapes `(a, 4)` aur `(b, 4)`, shape `(a, b)` ki table return karo.
- `soft_nms(boxes, scores, method, value, floor)`: ek image aur ek class, `scores` ki shape `(n,)` hai. Chune hue row numbers chunne ke kram mein aur unke scores return karo.
- `average_precision(found, truths, tau)`: ek class. `found` ek list hai jismein har image ki jodi `(boxes, scores)` hai, chune hue boxes chunne ke kram mein; `truths` ek list hai jismein har image ka shape `(g, 4)` ka array hai, jahan `g` 0 bhi ho sakta hai. AP return karo.

Inputs ko mat badalna. Functions ke aas paas ka program cases padhta hai aur result print karta hai.
