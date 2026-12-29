Missing values se bhari readings se har naye fruit lot ke kharaab hone ka **chance** predict karo.

**`spoil_chance(train, label, fresh)` likho.** `train` `(n, d)` float array hai, missing reading ke liye `nan`; `label` mein `n` values 0 ya 1: `1` kharaab, `0` theek. `fresh` `(m, d)` usi tarah ka. 0 se 1 tak `m` chances return karo. Inputs ko mat badalna.

Data ke baare mein:

- Kai columns mein ek tihai ya zyada readings gayab hain, shayad hi kisi lot ki poori row hai, aur koi column poora khaali ho sakta hai.
- Clerk kehta hai: "Kabhi meter busy tha. Kabhi maine phal dekha aur zaroorat nahi samjhi. Kabhi reading ajeeb lagi aur maine chhod di." Kaunsa column kya hai koi nahi jaanta.
- Column mean se bharke ek theek model train karne par chances kharaab aaye, aur zyada data se farak nahi pada.

Chance $p$ pehle $[0.001,\ 0.999]$ mein laaya jaata hai. Sach $y$ aur natural log ke saath:

$$L = -\frac{1}{m} \sum_{i=1}^{m} \left( y_i \log p_i + (1 - y_i) \log (1 - p_i) \right)$$

**Bar: file ke cases par $L$ ka mean zyada se zyada `0.38`.** Har lot ko 0.5 kehne ki cost lagbhag 0.69 hai. Koi bhi method chalega; output dikhaye jaisa hona zaroori nahi. Har case alag store hai, apne columns aur clerk ke saath.
