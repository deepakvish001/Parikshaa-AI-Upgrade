Apna language model serve karne wali app ka machine aur cache bill nikaalo, aur har 1000 requests ka kharch.

**`request_bill(load, hit, tokens_in, tokens_out, speed_in, speed_out, busy, least, rent, look)` likho.** `load` 1-D float array hai: `load[h]` ghante $h$ mein requests per second hai, poore ghante same.

Requests ka `hit` hissa cache se jawab paata hai aur kisi machine tak nahi jaata. Baaki har request ek machine ko itne seconds busy rakhti hai:

$$s = \frac{\text{tokens\_in}}{\text{speed\_in}} + \frac{\text{tokens\_out}}{\text{speed\_out}}$$

(speeds tokens per second hain). Machine zyada se zyada `busy` hisse time busy reh sakti hai. To ghante $h$ ko itni machines chahiye:

$$\text{need}_h = \frac{\text{load}_h \cdot (1 - \text{hit}) \cdot s}{\text{busy}}$$

Machines **poori aur ghante ke hisaab se** kiraye par milti hain: need ko cover karne wala sabse chhota whole number, aur `least` se kam kabhi nahi. Need whole number se `0.000001` tak hi upar ho to wahi number maana jaata hai.

Ek machine ka kiraya `rent` rupees per ghanta hai. Cache mein dekhne ka kharch `look` rupees per 1000 requests hai, **har** request ke liye, mile ya na mile.

**Chaar numbers return karo:**

1. kisi bhi ghante mein sabse zyada machines;
2. poora bill rupees mein;
3. har 1000 requests par rupees, saari requests ginkar; koi request na ho to 0;
4. idle share: kiraye ke machine time ka wo hissa jisme kaam nahi tha; kuch kiraye par na liya ho to 0.
