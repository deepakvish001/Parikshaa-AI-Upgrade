Har step ke loss aur slopes ke record se batao training kis step par, kis rule se rukti hai.

Record me steps `0, 1, 2, ...` hain. Step `0` shuruaat hai. Step $i$ par rules:

- `slope`: slope vector ki lambai $\|g\| = \sqrt{g_1^2 + g_2^2 + \dots}$ `tol_slope` se **kam**.
- `progress`: loss ke pichhle `patience` badlav, step $i-1$ se $i$ wale tak, sab **chhote**. Badlav chhota hai jab loss `tol_gain` se kam gira ya wahi raha. **Badha** hua loss chhota nahi.
- `limit`: $i$ `cap` ke barabar, yaani allowed steps ki had.

`0` se har step check karo. Pehle us step par ruko jahan kam se kam ek rule sahi ho. Kai sahi hon to upar ki list me pehle wala naam lo.

**`why_stop(loss, slopes, tol_slope, tol_gain, patience, cap)` likho.** `loss` lambai `m` ka 1-D float array hai; `slopes` ki shape `(m, d)`, har step ki ek row.

**Rule ka naam aur step number return karo.** Record hamesha step `cap` tak jaata hai, to jawab hamesha hai. Aas paas ka program cases padhta hai aur results print karta hai.
