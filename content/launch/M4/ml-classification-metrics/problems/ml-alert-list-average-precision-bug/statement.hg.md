Har subah Nagpur ke ek cyber cell ko bank accounts ki list milti hai, suspicion score ke saath. Officers chahte hain ki asli fraud upar ho. Poori list ka ek mark hai **average precision**.

Ek line scores par neeche aati hai aur har **alag** score par rukti hai, sabse bada pehle. Stop $i$ par wo saare accounts flag hote hain jinka score **utna ya usse zyada** hai. Precision $P_i$ flag kiye accounts mein fraud ka hissa hai. Recall $R_i$ saare frauds mein se flag hue frauds ka hissa hai, aur pehle stop se pehle $R_0 = 0$. Tab

$$AP = \sum_{i \ge 1} (R_i - R_{i-1}) \cdot P_i$$

Agar list mein koi fraud nahi, to mark `0.0` hai.

Starter mein kisi ka likha hua program hai. Usme **do galtiyan** hain, aur officers ne ye dekha:

- Accounts `0.5` (fraud) aur `0.5` (sahi) ko mark 0 milta hai. Doosre order mein likho to unhi do accounts ko 0.5 milta hai.
- Jis list mein ek hi fraud ho, sabse upar aur wahan akela, use 1 nahi, 0 milta hai.
- Sample 1 sahi aata hai, sample 2 nahi.

**`average_precision(scores, fraud)` ko theek karo** taaki wo har list ke liye $AP$ return kare. `scores` 1-D float array hai aur `fraud` 0 aur 1 ka 1-D array. Rows ke order se farq nahi padna chahiye. Koi line badlo ya naya likho; inputs ko mat badalna. Ek list mein 60000 accounts aur hazaaron alag scores ho sakte hain, aur function ko uske liye bhi kaafi tez hona chahiye.

Function ke aas paas ka program sahi hai: wo cases padhta hai aur result print karta hai.
