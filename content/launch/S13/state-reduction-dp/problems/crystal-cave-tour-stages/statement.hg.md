**Path ko aise stages me kaato ki stage numbers kabhi na ghatein, aur tea stalls ki sabse badi kamai batao.** Path `n` metre ka hai, 12 tak crystal kinds, `0` se `11`. `crystal[i]` metre `i` par dikhne wale kinds `c` ke `2^c` ka sum hai: `crystal[i] = 5` yaani kinds `0` aur `2`, `crystal[i] = 0` yaani khaali deewar.

Har **stage** ek ya zyada lagataar metre, aur har metre theek ek me. **Stage ka number** uske kam se kam ek metre par dikhne wale saare kinds ke `2^c` ka sum. **Koi stage number pichhle se chhota nahi** (barabar chalega).

Metre `i` par khatam stage `sale[i]` kamata hai; aakhri `n` par khatam. Ek hi stage hamesha allowed.

`bestTour(n, crystal, sale)` likho (Python aur C me: `best_tour`) jo ye total lautaye.
