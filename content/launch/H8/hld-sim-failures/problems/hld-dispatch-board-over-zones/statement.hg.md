**Ambulance dispatch board ke servers teen zones me aise baanto ki koi bhi ek zone chala jaaye to bhi board chalta rahe.** `plan(need)` likho. Wo `{"a": x, "b": y, "c": z}` lautata hai, yaani har zone me servers ki ginti. Agar ek bhi design aisa na ho jo saari zarooratein poori kare, to `None` lautao.

Peak par board ko har second `calls` requests milti hain. Ek server har second `server_rps` requests le sakta hai. Jitne servers zinda hain, sab requests barabar baant lete hain, zone koi bhi ho. Yaani `n` servers zinda hon to har ek ka `busy = calls / (n * server_rps)` hai.

Har zone ke liye `price` wahan ke ek server ka daam hai, aur `ms` wo samay jisme wahan ka server jawab deta hai.

Design tab tikta hai jab ye chaaron sach hon:

- `normal`: saare zones chalte hon to `busy` zyada se zyada 50% ho;
- `zone_lost`: ek zone ke saare servers chale jaayein to baaki servers ka `busy` zyada se zyada 85% ho. Ye teeno zones ke liye baari baari sach hona chahiye. Koi server na bache to ye fail hai. Bina servers wala zone bhi ja sakta hai, tab kuch nahi badalta;
- `answer_ms`: saare zones chalte hon to saare servers par `ms` ka ausat zyada se zyada `limit_ms` ho. Jis zone me zyada servers hain wo zyada gina jaata hai;
- `cost`: saare servers ka daam, aur har us zone ke liye ek baar `zone_fee` jisme kam se kam ek server hai, milakar zyada se zyada `budget` ho.

Exact fractions me hisaab karo: kuch round nahi hota. Ek bhi server na ho to pehli teeno zarooratein fail hain.

`a`, `b` aur `c` me har ek 0 se 40 tak ka poora number hai. **Jo bhi design tikta hai wo sahi hai.** Har design aazmana bahut dheema hai. Tum apne function ke neeche wala simulator call kar sakte ho: `simulate(need, design)` aur `report(need, design)`.

**Java, C++ aur JavaScript me.**

- Java aur C++: `need` ek object hai jisme wahi naam hain, jaise `need.server_rps`. `price` aur `ms` me teen-teen numbers hain: zones `a`, `b` aur `c` ke, isi order me.
- Java aur C++: `Design` lautao, ya jab koi design na tike to `null` (Java) ya `nullopt` (C++).
- JavaScript: `need` ek object hai. `{ a, b, c }` ya `null` lautao.
- Java me `simulate` aur `report` `Simulator` ke andar hain.
- Exact fraction ek `Frac` hai, poore numbers se bana: Java aur JavaScript me `new Frac(80, 100)`, saath me `plus`, `minus`, `times`, `over`, `atMost`, `below` aur `up`; C++ me `Frac(80, 100)`, saath me `+`, `-`, `*`, `/`, `<`, `<=` aur `up`.
