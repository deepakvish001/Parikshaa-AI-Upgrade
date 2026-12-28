Indore ki ek kirana chain har dukaan ki mahine ki sales ek model mein dena chahti hai, par sirf unka **kram** matter kare, rupaye nahi. Isliye har purani dukaan ko 0 se 1 tak ki ek **seat** milti hai.

$n$ purani dukaanon ko sales ke badhte kram mein rakho, jagah $0, 1, \dots, n - 1$ par. **Barabar** sales wali dukaanein apni jagahon ka average baantti hain. Is jagah ko $r$ kahein to

$$\text{seat} = \frac{r}{n - 1}$$

Agar purani dukaan ek hi ho, to uski seat `0.5` hai.

Ab Ujjain mein nayi dukaanein khulti hain. Unhe usi seedhi par seat milti hai, aur purani dukaanon ki seat nahi hilti. $x$ sales wali nayi dukaan ko milta hai

- bilkul utni hi sales wali purani dukaanon ki seat, agar koi ho;
- `0` agar $x$ saari purani sales se kam ho, aur `1` agar sabse zyada ho;
- warna, $a < x < b$ dono taraf ki sabse paas ki purani sales hon, to $(a, \text{seat}(a))$ se $(b, \text{seat}(b))$ tak ki seedhi line par $x$ wali value.

**`give_seats(old, new)` likho.** Dono 1-D integer arrays hain. Do float arrays return karo: purani dukaanon ki seats aur nayi dukaanon ki seats, dono input ke kram mein. Inputs ko mat badalna. Ek case mein 40,000 purani aur 40,000 nayi dukaanein ho sakti hain.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
