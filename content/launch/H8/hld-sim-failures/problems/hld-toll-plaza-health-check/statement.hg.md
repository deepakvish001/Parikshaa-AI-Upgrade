**Tay karo ki toll plaza kitne servers chalaye aur uski lanes unki sehat kaise check karein.** `plan(need)` likho. Wo `{"servers": n, "interval_s": i, "timeout_s": t, "threshold": h}` lautata hai. Agar ek bhi design aisa na ho jo saari zarooratein poori kare, to `None` lautao.

Plaza har second `rate` requests bhejta hai, jo servers me barabar bantti hain. `lanes` lanes me se har lane har server ko khud check karti hai, har `i` seconds me. `t` seconds tak jawab na aaye to wo check miss hai. Lagataar `h` misses ke baad lane us server ko chhod deti hai.

- **Server mar jaata hai.** Sabse bure haal me wo ek achhe check ke turant baad marta hai. Pehla miss `i` seconds baad shuru hota hai, aakhri `i * h` seconds baad, aur uska pata uske `t` seconds baad chalta hai. Isliye `notice = i * h + t`, tab bhi jab `t` `i` se zyada ho. Tab tak mare server ko apna hissa milta rehta hai, aur wo requests kho jaati hain.
- **Theek server bhi miss karta hai.** `misses` ek list hai, `[seconds, per_thousand]`: timeout `t` ho to wo aakhri row lo jiska `seconds` `t` ya usse kam hai. Uska `per_thousand` batata hai ki theek server 1000 me se kitne checks miss karta hai. `x = per_thousand / 1000` lo.
- **Check bhi kaam hai.** Har server ko har second `lanes / i` checks milte hain, aur ek check ek request jitna kaam hai.

Design tab tikta hai jab ye chaaron sach hon:

- `lost`: `rate / n * notice` zyada se zyada `lost_limit` ho;
- `alarms`: din bhar ke jhoothe alarms, `n * lanes * 86400 / i * x^h` se gine hue, zyada se zyada `alarms_a_day` hon;
- `load`: ek server mar kar hat chuka ho to baaki har ek ko har second `rate / (n - 1) + lanes / i` milta hai. Ye `server_rps` ka zyada se zyada 70% ho;
- `cost`: `n * (server_price + check_price * lanes / i)` zyada se zyada `budget` ho.

Saari values exact fractions hain; kuch round nahi hota. Ranges, poore number: `servers` 2 se 200, `interval_s` 1 se 30, `timeout_s` 1 se 10, `threshold` 1 se 8. **Jo bhi design tikta hai wo sahi hai.** Har design aazmana bahut dheema hai. Tum apne function ke neeche wala simulator call kar sakte ho: `simulate(need, design)` aur `report(need, design)`.

**Java, C++ aur JavaScript me.**

- Java aur C++: `need` ek object hai jisme wahi naam hain, jaise `need.server_rps`. `misses` me do-do numbers ki rows hain. `Design` lautao, ya jab koi design na tike to `null` (Java) ya `nullopt` (C++).
- JavaScript: `need` ek object hai. `{ servers, interval_s, timeout_s, threshold }` ya `null` lautao.
- Java me `simulate` aur `report` `Simulator` ke andar hain.
- Java ke `Design` me `interval_s` aur `timeout_s` ke naam `intervalS` aur `timeoutS` hain.
- Exact fraction ek `Frac` hai, poore numbers se bana: Java aur JavaScript me `new Frac(80, 100)`, saath me `plus`, `minus`, `times`, `over`, `atMost`, `below` aur `up`; C++ me `Frac(80, 100)`, saath me `+`, `-`, `*`, `/`, `<`, `<=` aur `up`.
