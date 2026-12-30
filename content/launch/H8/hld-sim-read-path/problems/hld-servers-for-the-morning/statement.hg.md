**Ek sheher ke school attendance portal ke liye servers chuno: batao kaunsa type kiraye par lena hai, aur kitne.** `plan(need)` likho. Wo `{"type": i, "servers": s}` lautata hai. Agar ek bhi design aisa na ho jo teeno zarooratein poori kare, to `None` lautao.

Har subah 8 baje `pupils` bachche portal kholte hain. Har bachcha `pages` pages kholta hai, aur ye sab `minutes` minutes ke andar hota hai. `need` ek dict hai jisme ye numbers aur neeche wale numbers hain. Simulator aise chalta hai:

- **Load.** Pages `minutes` me barabar faile hote hain. Yaani har second `pupils * pages / (minutes * 60)` requests aati hain, bina round kiye.
- **Servers.** `types` price list hai. Type `i` ka matlab `types[i]` hai; ginti 0 se shuru hoti hai. Us type ka ek server har second `rps` requests le sakta hai aur mahine ka `price` leta hai. Tumhare saare servers isi ek type ke hote hain, aur load barabar baantte hain.

Design tab tikta hai jab ye teeno sach hon:

- `busy`: har server par uske `rps` ka zyada se zyada 70% aaye;
- `rack`: `servers` zyada se zyada `slots` ho. Rack me `slots` jagah hain, aur har server ek jagah leta hai;
- `cost`: `servers * price` zyada se zyada `budget` ho.

`servers` poora number hai, kam se kam 1. **Jo bhi design tikta hai wo sahi hai.** Tumhare function ke neeche wale program me simulator hai; tum `simulate(need, design)` aur `report(need, design)` call kar sakte ho.

**Java, C++ aur JavaScript me.**

- Java aur C++: `need` ek object hai jisme wahi naam hain, jaise `need.pupils`. `types` `ServerType` ki list hai, jisme `rps` aur `price` hain. `Design` lautao, ya jab koi design na tike to `null` (Java) ya `nullopt` (C++).
- JavaScript: `need` ek object hai, aur `types` ka har item bhi object hai. `{ type, servers }` ya `null` lautao.
- Java me `simulate` aur `report` `Simulator` ke andar hain.
- Exact fraction ek `Frac` hai, poore numbers se bana: Java aur JavaScript me `new Frac(80, 100)`, saath me `plus`, `minus`, `times`, `over`, `atMost`, `below` aur `up`; C++ me `Frac(80, 100)`, saath me `+`, `-`, `*`, `/`, `<`, `<=` aur `up`.
