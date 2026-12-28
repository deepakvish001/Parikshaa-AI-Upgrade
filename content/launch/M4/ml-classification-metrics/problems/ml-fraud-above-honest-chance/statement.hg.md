Surat ki ek wallet company har transfer ko risk score deti hai. Alarm line chunne se pehle team jaanna chahti hai ki scores fraud ko sahi transfers se upar rakhte bhi hain ya nahi. Do numbers iska jawab dete hain.

**Area (AUC).** Ek fraud aur ek sahi transfer lo. Fraud ka score zyada ho to pair ko 1 milta hai, scores barabar hon to 0.5, aur sahi wala upar ho to 0. $P$ fraud aur $N$ sahi transfers ke saath:

$$\text{AUC} = \frac{\text{points earned by all } P \cdot N \text{ pairs}}{P \cdot N}$$

**Best gap.** Line $x$ par wo transfer rukta hai jiska score $x$ ke **barabar ya zyada** ho. Caught share hai ruke hue fraud divided by $P$; false share hai ruke hue sahi transfers divided by $N$. Best gap saari lines $x$ mein iski sabse badi value hai:

$$\text{gap}(x) = \text{caught share} - \text{false share}$$

Har score se upar wali line kuch nahi rokti aur uska gap 0 hai, isliye best gap kabhi negative nahi hota.

**`rank_quality(scores, fraud)` likho.** `scores` 1-D float array hai aur `fraud` 0 aur 1 ka 1-D array. AUC aur best gap return karo. Agar saare transfers ek hi tarah ke hon, to koi pair nahi: `0.5` aur `0.0` return karo.

Scores mein kam decimals hain, isliye **bahut se scores bilkul barabar hain**. 60,000 transfers ho sakte hain, har pair dekhne ke liye bahut zyada.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
