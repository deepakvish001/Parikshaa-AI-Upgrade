**Bhajan archive ki delivery design karo: batao har region ka kitna traffic CDN se jaayega, aur ghar par kitne servers lene hain.** `plan(need)` likho. Wo `{"near_cdn": a, "far_cdn": b, "servers": s}` lautata hai. Agar ek bhi design aisa na ho jo chaaron zarooratein poori kare, to `None` lautao.

Saari recordings India me tumhare servers par hain: yahi **origin** hai. `need["near"]` India ke shrotaon ke baare me hai aur `need["far"]` videsh walon ke: har second `rps` requests, origin tak ke raaste ka `origin_ms`, CDN ki sabse paas ki machine (**edge**) tak ke raaste ka `edge_ms`, aur `cdn_price`, har second 1000 requests ke liye CDN ka mahine ka daam. Baaki numbers `need` me hain. Simulator aise chalta hai:

- **Hisse.** Near shrotaon ki requests ka `near_cdn / 10` hissa CDN se jaata hai; baaki seedhe origin par. `far_cdn` far shrotaon ke liye wahi hai.
- **Edge.** CDN se jaane wali requests me se `hit_percent` percent ka jawab edge par mil jaata hai. **Baaki aage origin tak jaati hain.**
- **Origin.** `busy` = dono regions se har second origin tak pahunchne wali requests `/ (servers * server_rps)`. Origin ek request ke liye `wait = serve_ms / (1 - busy)` ms leta hai.
- **Ek request ka samay.** Edge par jawab mila: `edge_ms`. Seedhe origin: `origin_ms + wait`. CDN se hokar origin tak: `edge_ms + origin_ms + wait`.
- Mahine ka **bill** `= servers * server_price +` dono regions ka CDN kharch. Ek region ka CDN kharch = uski har second CDN se jaane wali requests `* cdn_price / 1000`.

Design tab tikta hai jab ye chaaron sach hon:

- `origin`: `busy` zyada se zyada 70% ho;
- `near_time`: near shrotaon ki requests ka ausat samay zyada se zyada `near_limit_ms` ho;
- `far_time`: far shrotaon ki requests ka ausat samay zyada se zyada `far_limit_ms` ho;
- `cost`: bill zyada se zyada `budget` ho.

Jab `busy` 1 ya zyada ho, dono samay fail hain. Kuch bhi round nahi hota. Ranges: dono hisse 0 se 10, `servers` 1 se 200, poore number. **Jo bhi design tikta hai wo sahi hai.** Neeche ke program me simulator hai; tum `simulate(need, design)` aur `report(need, design)` call kar sakte ho.

**Java, C++ aur JavaScript me.**

- Java aur C++: `need` ek object hai jisme wahi naam hain, jaise `need.server_rps`. `near` aur `far` dono `Region` hain, isliye `need.near.rps` padhte hain. `Design` lautao, ya jab koi design na tike to `null` (Java) ya `nullopt` (C++).
- JavaScript: `need`, `need.near` aur `need.far` objects hain. `{ near_cdn, far_cdn, servers }` ya `null` lautao.
- Java me `simulate` aur `report` `Simulator` ke andar hain.
- Java ke `Design` me `far_cdn` aur `near_cdn` ke naam `farCdn` aur `nearCdn` hain.
- Exact fraction ek `Frac` hai, poore numbers se bana: Java aur JavaScript me `new Frac(80, 100)`, saath me `plus`, `minus`, `times`, `over`, `atMost`, `below` aur `up`; C++ me `Frac(80, 100)`, saath me `+`, `-`, `*`, `/`, `<`, `<=` aur `up`.
