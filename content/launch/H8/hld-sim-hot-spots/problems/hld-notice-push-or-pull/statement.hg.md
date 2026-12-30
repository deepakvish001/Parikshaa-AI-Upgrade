**Panchayat app ka notice feed design karo: batao kis size tak ke account ke notices uske followers ko push hon, aur kitne workers aur store nodes kiraye par lene hain.** `plan(need)` likho. Wo `{"line": a, "workers": w, "nodes": n}` lautata hai. Agar ek bhi design aisa na ho jo saari zarooratein poori kare, to `None` lautao.

`users` log ward, gaon aur zile ke accounts follow karte hain. `need["groups"]` ek list hai, `[followers, accounts, posts]`, sizes badhte kram me: `accounts` accounts me har ek ke `followers` followers hain, aur group ke saare accounts milkar har ghante `posts` notices daalte hain. Saare users milkar app har second `opens` baar kholte hain. Hisaab exact fractions me hai:

- **Line.** `followers <= a` wale groups push hote hain, baaki pull.
- **Push.** Push hone wala notice har follower ke liye ek baar likha jaata hai. Har second ke `pushes` push hone wale groups par `followers * posts / 3600` ka jod hai.
- **Pull.** `pulled` pull hone wale groups par `followers * accounts / users` ka jod hai: ek user ausatan aise itne accounts follow karta hai. App kholne par `1 + pulled` lookups hote hain, ek ke baad ek.
- **Store.** Har second `pushes + opens * (1 + pulled)` operations nodes me barabar bantte hain, chahe workers kitne bhi kam hon. `busy` = ek node ke operations / `node_ops`.
- **Slowing.** `busy` 1 se kam ho to lookup `read_ms / (1 - busy)` ms leta hai, aur push `write_ms / (1 - busy)` ms. `busy` 1 ya zyada ho to `open_time` aur `reach` hamesha fail hain.
- **Reach.** Har worker ek ke baad ek push karta hai, isliye sab milkar har second `rate = w * 1000 * (1 - busy) / write_ms` push karte hain. Push hone wale sabse bade group ka notice sab tak `followers / (rate - pushes)` seconds me pahunchta hai. `rate <= pushes` ho to `reach` fail hai. Koi group push na ho to wo tikta hai.

Design tab tikta hai jab ye chaaron sach hon:

- `store`: `busy` zyada se zyada 70% ho;
- `open_time`: ek baar kholne ke lookups milkar zyada se zyada `open_ms` lein;
- `reach`: upar wala samay zyada se zyada `reach_s` ho;
- `cost`: `w * worker_price + n * node_price` zyada se zyada `budget` ho.

Poore number: `line` 0 se 10000000, `workers` 0 se 500, `nodes` 1 se 100. **Jo bhi design tikta hai wo sahi hai.** Neeche diye `simulate(need, design)` aur `report(need, design)` call kar sakte ho.

**Java, C++ aur JavaScript me.**

- Java aur C++: `need` ek object hai jisme wahi naam hain, jaise `need.node_ops`. `need.groups` `Group` ki list hai: Java me `group.followers()`, `group.accounts()`, `group.posts()`, C++ me wahi naam bina `()` ke.
- Java aur C++: `Design` lautao, ya jab koi design na tike to `null` (Java) ya `nullopt` (C++).
- JavaScript: `need` ek object hai, aur har group `[followers, accounts, posts]` hai. `{ line, workers, nodes }` ya `null` lautao.
- Java me `simulate` aur `report` `Simulator` ke andar hain.
- Exact fraction ek `Frac` hai, poore numbers se bana: Java aur JavaScript me `new Frac(80, 100)`, saath me `plus`, `minus`, `times`, `over`, `atMost`, `below` aur `up`; C++ me `Frac(80, 100)`, saath me `+`, `-`, `*`, `/`, `<`, `<=` aur `up`.
