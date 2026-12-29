Helpline bot ke chhote jawab ko ek ya zyada **accepted answers** se score karo: ek sakht mark (exact match) aur ek naram mark (F1).

Pehle har text ko is order me **saaf** karo:

1. saare letters chhote karo;
2. har wo character mita do jo letter `a-z`, digit `0-9` ya space nahi hai (mita do, wahan space mat rakho);
3. spaces par shabdon me todo, aur shabd `a`, `an` aur `the` hata do.

Phir bot ke shabdon ko ek accepted answer ke shabdon se compare karo:

- **exact** 1 hai jab dono lists me wahi shabd usi order me hon, warna 0.
- **F1** order nahi dekhta. $c$ common shabdon ki ginti hai: jo shabd ek list me $x$ baar aur doosri me $y$ baar hai, wo $\min(x, y)$ baar gina jaata hai. Bot ke $m$ shabd aur accepted answer ke $g$ shabd hon to

$$P = \frac{c}{m}, \quad R = \frac{c}{g}, \quad F_1 = \frac{2 P R}{P + R}$$

$P$ bot ke shabdon ka wo hissa hai jo sahi hai (precision) aur $R$ accepted shabdon ka wo hissa jo mil gaya (recall). $c = 0$ ho to F1 0 hai. Par saaf karne ke baad **dono** lists khaali hon, to exact aur F1 dono 1 hain.

**`match_scores(answer, accepted)` likho.** `answer` string hai aur `accepted` strings ki list. Saare accepted answers par sabse bada exact mark aur sabse bada F1 return karo.
