Ek dher mein do tarah ke nariyal hain, kind 0 aur kind 1. Bechne wale ne saare `n` tole, par sirf kuch par kind batane wala tag hai. Bina tag wale bhi kaam aane chahiye.

Dher ke baare mein hum ye maante hain: ek nariyal chance $q$ (yaani **share**) se kind 1 ka hai aur chance $1 - q$ se kind 0 ka. Kind $c$ ke andar weights ek bell curve par chalte hain jiska mean $m_c$ aur variance $v_c$ hai:

$$f_c(x) = \frac{1}{\sqrt{2 \pi v_c}} \exp\left(-\frac{(x - m_c)^2}{2 v_c}\right)$$

**Shuruaat.** Paanch numbers $q, m_0, v_0, m_1, v_1$ sirf tag wale nariyalon par fit karo: $q$ unka wo hissa hai jo kind 1 ka hai, aur $m_c$, $v_c$ kind $c$ ke tag walon ka mean aur variance hain (unki ginti se divide).

**Ek round** ke do hisse hain, aur aise `rounds` round hote hain:

1. Abhi ke paanch numbers se har bina tag wale nariyal ke liye wo chance nikalo ki wo kind 1 ka hai, uska weight jaante hue. Tag wala nariyal pakka apni kind ka hai.
2. Paanchon numbers **saare** `n` nariyalon par phir se fit karo, jahan har nariyal har kind mein utna hi gina jaata hai jitna uska us kind ka hone ka chance hai. Variance **naye** mean se nikalta hai.

`floor` se chhota variance `floor` se badal diya jaata hai, shuruaat mein bhi aur har round mein bhi.

**`fit_two_kinds(weight, tag, rounds, floor)` likho.** `tag` mein 0, 1 ya bina tag ke liye -1 hai. $q, m_0, v_0, m_1, v_1$ aur **score** return karo: aakhri paanch numbers ke hisaab se poora dher kitna likely hai, uska natural log. Kind $c$ ka tag wala nariyal kind $c$ hone ka chance guna $f_c(x)$ deta hai; bina tag wala isi ka dono kinds par sum deta hai; score saare nariyalon ke logs jodta hai.

Weights dono bells se bahut door bhi ho sakte hain. Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
