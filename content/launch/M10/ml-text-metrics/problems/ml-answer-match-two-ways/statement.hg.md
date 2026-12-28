Station ka ek helpline bot chhote sawaalon ke jawab deta hai, aur logon ne har sawaal ke liye ek ya zyada **accepted answers** likh rakhe hain. Bot ke jawab ko do marks milte hain: ek sakht aur ek naram.

Pehle har text ko isi kram mein **saaf** karo:

1. saare letters chhote kar do;
2. jo character letter `a-z`, digit `0-9` ya space nahi hai, use mita do (mitao, uski jagah space mat rakho);
3. spaces par tod kar words banao, aur `a`, `an` aur `the` words hata do.

Phir bot ke words ko ek accepted answer ke words se milao:

- **exact** 1 hai jab dono lists mein wahi words usi kram mein hon, warna 0.
- **F1** kram nahi dekhta. Maan lo $c$ common words ki ginti hai: jo word ek list mein $x$ baar aur doosri mein $y$ baar hai, wo $\min(x, y)$ baar gina jaata hai. Bot ke $m$ words aur accepted answer ke $g$ words hon to

$$P = \frac{c}{m}, \quad R = \frac{c}{g}, \quad F_1 = \frac{2 P R}{P + R}$$

Yahan $P$ bot ke words ka wo hissa hai jo sahi hai (precision) aur $R$ accepted words ka wo hissa jo mil gaya (recall). Agar $c = 0$ ho to F1 0 hai. Lekin saaf karne ke baad **dono** lists khaali hon to exact aur F1 dono 1 hain.

**`match_scores(answer, accepted)` likho.** `answer` ek string hai aur `accepted` strings ki list. Saare accepted answers par sabse bada exact mark aur sabse bada F1 return karo.
