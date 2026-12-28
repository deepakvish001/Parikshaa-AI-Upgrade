Kiln jalne se pehle ek model har pot ko dekh kar batata hai ki wo crack hoga ya nahi. Uska raw output ek number $z$ hai, jise **logit** kehte hain: 0 se bahut upar matlab "haan, pakka", 0 se bahut neeche matlab "nahi, pakka". Crack hone ka chance hai

$$p = \frac{1}{1 + \exp(-z)}$$

Label $y$ crack hue pot ke liye 1 hai aur baaki ke liye 0. Loss matlab hairani: jo sach mein hua, use model ne jo chance diya tha, uska minus natural log. Crack hue pots kam hote hain, isliye unka loss ek weight $c$ se guna hota hai:

$$\text{loss} = -c \cdot y \cdot \log(p) - (1 - y) \cdot \log(1 - p)$$

**`yes_no_bill(logit, label, yes_weight)` likho.** `logit` aur `label` `(n,)` shape ke float arrays hain, `yes_weight` number $c$ hai. `n` losses ka array aur unka mean return karo. Mean `n` se divide hota hai, weights se nahi.

Logits ka size 1000 tak jaata hai. Wahan `exp` overflow kar sakta hai aur `p` round hokar theek 0 ya 1 ban sakta hai, jabki asli loss ek normal number hai: $z = -1000$ aur $y = 1$ par wo $1000 \cdot c$ hai. Tumhara jawab wahan bhi sahi hona chahiye. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
