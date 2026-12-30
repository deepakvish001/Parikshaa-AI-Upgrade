**Ek gateway design karo jo petrol pumps se payments leta hai aur dheeme bank se unki manzoori maangta hai: uske zones, servers, timeout aur tries lautao.** `plan(need)` likho. Wo `{"zones": z, "servers": s, "timeout_ms": t, "tries": k}` lautata hai. Agar ek bhi design aisa na ho jo saari zarooratein poori kare, to `None` lautao. `servers` **har zone me** servers ki ginti hai.

`need` ek dict hai. Peak par har second `payments` payments aati hain, aur har ek ko ek worker sambhalta hai:

- **Copy.** Pehle payment ek zone se doosre me copy hoti hai, ek ke baad ek: `(z - 1) * copy_ms` ms.
- **Calls.** Phir bank ko call jaati hai. `answers` ki rows `[ms, percent]` hain, dono badhte hue: **saari** calls ke utne percent ka jawab `ms` ke andar aata hai. Call us pehli row ka `ms` leti hai jisme wo aa jaati hai. Jin rows ka `ms` `t` se zyada hai unhe mat gino: jo calls `t` tak ki rows me nahi aatin, wo sab `t` ms baad kaat di jaati hain. Sample 1 ise `t = 500` ke liye dikhata hai.
- **Tries.** Kaati hui call `gap_ms` baad phir hoti hai, jab tak `k` calls na ho jaayein. Har call ke chances wahi hain. Payment number wahi rehta hai, isliye paise do baar nahi katte. `q` kaati hui calls ka hissa hai (0.1 matlab 10%): ek payment ko ausatan `1 + q + ... + q^(k-1)` calls lagti hain, aur payments ka `q^k` hissa fail hota hai.
- **Workers.** Worker copy aur har call ke dauraan ruka rehta hai, gap me **nahi**. Busy workers = har second ki payments guna ek payment ke ausat ruke seconds. Ek server me `workers` workers hain.

Kuch bhi round nahi hota. Design tab tikta hai jab ye paanchon sach hon:

- `paid`: 10,000 me se kam se kam `paid_of_10000` payments fail na hon;
- `wait`: copy, `k` poore timeouts aur `k - 1` gaps milakar zyada se zyada `wait_ms` lein;
- `bank`: har second ki payments guna ausat calls zyada se zyada `bank_calls` ho;
- `workers`: **ek zone band ho** to baaki zones ke zyada se zyada 70% workers busy hon (ek hi zone ho to ye fail hai);
- `cost`: `z * (zone_price + s * server_price)` zyada se zyada `budget` ho.

Ranges: `zones` 1 se 4, `servers` 1 se 100, `tries` 1 se 5, `timeout_ms` 100 se 5000, 100 ke steps me. **Jo bhi design tikta hai wo sahi hai.** Tum `simulate` aur `report` call kar sakte ho.

**Java, C++ aur JavaScript me.**

- Java aur C++: `need` ek object hai jisme wahi naam hain, `need.bank_calls`, aur `answers` do-do numbers ki rows hain. `Design` lautao, ya jab koi design na tike to `null` (Java) ya `nullopt` (C++).
- JavaScript: `need` ek object hai. `{ zones, servers, timeout_ms, tries }` ya `null` lautao.
- Java me `simulate` aur `report` `Simulator` ke hain, aur `Design` ka `timeout_ms` wahan `timeoutMs` hai.
- Exact hisson ke liye program me ek class `Frac` hai, jisme fraction ke saare hisaab hain. Java aur JavaScript me wo tumhare function ke neeche hai, C++ me sabse upar.
- Exact fraction ek `Frac` hai, poore numbers se bana: Java aur JavaScript me `new Frac(80, 100)`, saath me `plus`, `minus`, `times`, `over`, `atMost`, `below` aur `up`; C++ me `Frac(80, 100)`, saath me `+`, `-`, `*`, `/`, `<=` aur `up`.
