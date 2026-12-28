Ek cricket scoring team ke paas `m` ready models hain. Har model innings ke total runs ka forecast deta hai. `n` purani innings ke liye saare forecasts aur asli runs hain; `q` nayi innings ke liye sirf forecasts hain. **Har nayi innings ke runs ka ek forecast do.** Models ka istemaal kaise ho, ye tum tay karoge.

Team apne models ke baare mein ye jaanti hai:

- Wo alag alag cheezein dekhte hain (pitch, batting, mausam), aur zyadatar ko tasveer ka sirf ek hissa dikhta hai.
- Kuch lagbhag ek hi model hain do naamon se, aur kai ek hi idea par bane hain.
- Unmein se ek hamesha lagbhag barabar runs se chookta hai. Ek aur aam total ke aas paas bahut zyada ya bahut kam jhoolta hai.
- Purane forecasts result pata chalne se **pehle** banne chahiye the. Zyadatar models ke liye aisa hi hai. Par kuch cases mein ek model ne apne purane forecasts baad mein dobara banaye, jab results aa chuke the. Koi maanta nahi.
- Pichhle season unhone sabse zyada weight use diya jo purani innings par sabse achha tha. Kaagaz par wo kamaal tha; nayi innings par wo kabhi kabhi har baar aam total bolne se bhi bura nikla.

Har case mein error ko is se naapa jaata hai ki nayi innings ke asli runs $y_1, \dots, y_q$ apne mean $\bar{y}$ ke aas paas kitna failte hain; $\hat{y}_i$ tumhara forecast hai:

$$E = \sqrt{\frac{\sum_{i=1}^{q} (\hat{y}_i - y_i)^2}{\sum_{i=1}^{q} (y_i - \bar{y})^2}}$$

Score ek test file ke cases par $E$ ka average hai. **Chhota behtar hai**, aur jawab tab pass hota hai jab $\text{score} \le 0.30$.

**`blend_runs(past, runs, new)` likho.** `past` shape `(n, m)` ka float array hai, `runs` mein `n` asli totals hain, aur `new` ki shape `(q, m)` hai, models usi kram mein. `q` numbers return karo. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur tumhare jawab print karta hai.
