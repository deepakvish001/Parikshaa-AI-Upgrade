**Bus pass ki site ke renewals ek dheeme fare office ko call karte hain: uske liye timeout, tries ki ginti aur workers ki ginti chuno.** `plan(need)` likho. Wo `{"timeout_s": s, "tries": k, "workers": n}` lautata hai. Agar ek bhi design aisa na ho jo saari zarooratein poori kare, to `None` lautao.

Har second `renewals` log pass renew karte hain. Har ek ke liye ek worker fare office ko call karta hai. `s` seconds tak jawab na aaye to wo try fail hai, aur wahi worker turant phir call karta hai, kul `k` tries tak.

Office ka ek `calm` ghanta hai aur ek `slow` ghanta. Har ek ke liye `answers` ek list hai, `[seconds, percent]`: itne percent calls ka jawab theek utne seconds baad aata hai. Baaki ka jawab kabhi nahi aata. Theek `s` seconds par aaya jawab bhi gina jaata hai. Tries ek doosre par nirbhar nahi hain.

Har ghante ke liye maan lo `p` = calls ka wo hissa jiska jawab `s` seconds ke andar aa jaata hai, aur `q = 1 - p`. Tab:

- ek renewal `1 - q^k` chance se safal hota hai;
- wo ausat me `m = 1 + q + ... + q^(k-1)` calls karta hai;
- ek call worker ko jawab aane tak rokti hai, aur tab tak jawab na aaye to poore `s` seconds. `h` saari calls par iska ausat hai, seconds me;
- har second `renewals * m` calls office pahunchti hain, aur `renewals * m * h` workers busy rehte hain.

Design tab tikta hai jab ye paanchon sach hon. `success`, `office` aur `workers` dono ghanton me tikne chahiye:

- `success`: safal hone ka chance us ghante ke liye `success` me diye percent se kam na ho;
- `wait`: `s * k` zyada se zyada `wait_s` ho;
- `office`: har second ki calls zyada se zyada `office_rps` hon;
- `workers`: busy workers `n` ke zyada se zyada 80% hon;
- `cost`: `n * worker_price` zyada se zyada `budget` ho.

Saari values exact fractions hain; kuch round nahi hota. Ranges: `timeout_s` 1 se 60, `tries` 1 se 6, `workers` 1 se 5000, poore number. **Jo bhi design tikta hai wo sahi hai.** Tum apne function ke neeche wala simulator call kar sakte ho: `simulate(need, design)` aur `report(need, design)`.

**Java, C++ aur JavaScript me.**

- Java aur C++: `need` ek object hai jisme wahi naam hain. `answers` aur `success` map hain jinki keys `calm` aur `slow` hain: Java me `need.answers.get("slow")`, C++ me `need.answers.at("slow")`. Har hour ke answers me do-do numbers ki rows hain.
- Java aur C++: `Design` lautao, ya jab koi design na tike to `null` (Java) ya `nullopt` (C++).
- JavaScript: `need` ek object hai. `{ timeout_s, tries, workers }` ya `null` lautao.
- Java me `simulate` aur `report` `Simulator` ke andar hain.
- Java ke `Design` me `timeout_s` ka naam `timeoutS` hai.
- Exact fraction ek `Frac` hai, poore numbers se bana: Java aur JavaScript me `new Frac(80, 100)`, saath me `plus`, `minus`, `times`, `over`, `atMost`, `below` aur `up`; C++ me `Frac(80, 100)`, saath me `+`, `-`, `*`, `/`, `<`, `<=` aur `up`.
