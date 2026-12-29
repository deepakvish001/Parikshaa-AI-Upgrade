`m` ready models ke innings total runs ke forecasts se, har nayi innings ka ek forecast do.

**`blend_runs(past, runs, new)` likho.** `past` `(n, m)` floats: purani innings ke forecasts, `runs` unke `n` asli totals, `new` `(q, m)` nayi innings ke forecasts, models usi order mein. `q` numbers return karo. Inputs ko mat badalna.

Team ko pata hai:

- Models alag cheezein dekhte hain (pitch, batting, weather); zyadatar sirf kuch hissa dekhte hain.
- Kuch lagbhag ek hi model do naamon se hain, aur kai ek hi idea share karte hain.
- Ek hamesha lagbhag same runs se off hota hai; doosra aam total ke aas-paas bahut zyada ya kam jhoolta hai.
- Purane forecasts result se **pehle** bane hone chahiye the. Kuch cases mein ek model ne apne purane forecasts baad mein dobara banaye, jab results aa chuke the. Koi maanta nahi.
- Past mein best ko zyada weight kaagaz par shandaar tha, par nayi innings par kabhi har baar aam total bolne se bhi bura.

Nayi innings ke asli runs $y_i$, unka mean $\bar{y}$ aur tumhare $\hat{y}_i$ ho to:

$$E = \sqrt{\frac{\sum_{i=1}^{q} (\hat{y}_i - y_i)^2}{\sum_{i=1}^{q} (y_i - \bar{y})^2}}$$

Score test file ke cases par $E$ ka mean hai. **Chhota behtar**; $\text{score} \le 0.30$ par pass.
