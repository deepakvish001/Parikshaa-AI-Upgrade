Jo simulation sample pass karta hai, wo bhi kinaaron par fail ho sakta hai. Submit se pehle is table ki har laagu row ke liye ek chhota test banao:

| Corner | Khud se poochho | Aam galti |
|---|---|---|
| Pehla aur aakhri | Kya pehla kadam aur aakhri element bhi wahi niyam maante hain? | loop galti se n − 1 par ruk jaata hai |
| Khaali | n = 0, khaali command string, khaali hoti queue? | aisi line padhna jo hai hi nahi; kuch bhi print na karna |
| Size 1 | 1 insaan, 1 × 1 grid, 1 cell ki ring | aisa padosi jo khud wahi cell hai |
| Barabar values | 2 cells ki ek jaisi ginti | tie ka niyam code nahi hua |
| Wrap-around | ghadi 23:59 paar karti hai, ring cell n paar karti hai | `%` se pehle negative number |
| Bade numbers | total 2·10^9 paar kar sakta hai | `int` jo chupchaap overflow hota hai |

Tie ke niyam par khaas dhyan do. "Sabse vyast cell print karo" poora niyam nahi; statement jodta hai "agar kai hon, to sabse chhota print karo" (ya pehla, ya koi bhi). Chhote se bade ki taraf scan karte hue strict `>` pehle jeetne wale ko rakhta hai aur `>=` aakhri ko. Soch kar chuno.

0 se numbered n cells ki ring par left ka safe kadam `(i - 1 + n) % n` hai. `+ n` value ko non-negative rakhta hai, kyunki C++ aur Java dono me `-1 % n` ka jawab `-1` hai, `n - 1` nahi.
