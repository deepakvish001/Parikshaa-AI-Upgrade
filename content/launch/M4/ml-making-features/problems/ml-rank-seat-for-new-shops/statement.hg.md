Monthly sales ki jagah 0 se 1 tak ki **seat** rakho jo sirf unka kram bachaye; purani dukaanon se seekho aur nayi par lagao.

$n$ purani dukaanon ko sales ke badhte kram mein jagah $0, 1, \dots, n - 1$ par rakho. **Barabar** sales wali dukaanein apni jagahon ka average baant leti hain. Ye jagah $r$ ho to

$$\text{seat} = \frac{r}{n - 1}$$

Sirf ek purani dukaan ho to uski seat `0.5` hai.

Nayi dukaanon ko usi seedhi par seat milti hai, aur purani seats nahi hiltin. Sales $x$ wali nayi dukaan ko milta hai

- bilkul same sales wali purani dukaanon ki seat, agar koi ho;
- `0` agar $x$ saari purani sales se neeche ho, aur `1` agar sab se upar;
- warna, $a < x < b$ dono taraf ki sabse paas wali purani sales hon, to $(a, \text{seat}(a))$ se $(b, \text{seat}(b))$ tak ki seedhi line par $x$ ki value.

**`give_seats(old, new)` likho.** Dono 1-D integer arrays hain. **Do float arrays return karo:** purani dukaanon ki seats aur nayi ki, dono input ke kram mein. Inputs mat badalna. Ek case mein 40,000 purani aur 40,000 nayi dukaanein ho sakti hain.
