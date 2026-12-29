**Ek band fence ka sabse bada profit batao: andar ke values minus taar ka daam.** Maidan me cells ki `n` rows aur `m` columns hain, har ek ki value (positive ya negative).

Fence cell sides ke saath chalti hai, bahar wale border par bhi. Wo **ek** band loop hai jo khud ko cross ya touch nahi karta, cell ke corner par bhi nahi. Har use ki side ka daam `w`.

Profit = loop ke **andar** ke cells ki values ka sum minus taar ka daam. Kam se kam ek cell andar wala loop banana hi hai, chahe profit negative ho.

`bestLoop(n, m, w, value)` likho (Python aur C me: `best_loop`) jo ye profit lautaye.
