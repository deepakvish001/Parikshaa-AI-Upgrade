**Mandir ke live darshan page ka cache design karo: batao kitne cache nodes kiraye par lene hain, ring par har ek ke kitne points hon, aur har app server sabse garam kitne items khud rakhe.** `plan(need)` likho. Wo `{"nodes": n, "points": v, "local": k}` lautata hai. Agar ek bhi design aisa na ho jo saari zarooratein poori kare, to `None` lautao.

`need["items"]` ek list hai, `[id, rps]`, sabse garam pehle: video segment, queue status waghairah, aur festival ke din har second unke reads. Simulator aise chalta hai:

- **Hash.** `spot(x) = (x * x * 31 + x * 97 + 13) % 10007`.
- **Ring.** Nodes aur points ke number 0 se shuru hote hain. Node `i` ka point `j` `spot((i + 1) * 1009 + j * 97)` par hota hai. Item `spot(id)` par hota hai. Wo us node ka hai jiska point uski jagah par ya uske baad sabse pehle aata hai; aakhri point ke baad phir pehla aata hai. Do nodes ke points ek hi jagah hon to chhote number wala node uska maalik hai.
- **Local layer.** `apps` app servers me se har ek list ke pehle `k` items khud rakhta hai. Aisa item har app server ring se har `ttl_s` seconds me ek baar maangta hai. Isliye apne node par us item ke reads har second `ceil(apps / ttl_s)` tak gir jaate hain, ya `rps` hi rehte hain agar wo kam ho.
- **Load.** Node ka load uske items ke reads ka jod hai.

Design tab tikta hai jab ye chaaron sach hon:

- `load`: kisi node par `node_rps` ke 70% se zyada na ho;
- `one_down`: koi bhi ek node fail ho to uske points ring se hat jaate hain aur items ke naye nodes dhoondhe jaate hain; tab bhi kisi doosre node par `node_rps` ke 95% se zyada na ho. 1 node ho to ye fail hai;
- `table`: `n * v` zyada se zyada `max_points` ho;
- `cost`: `n * node_price + apps * k * local_price` zyada se zyada `budget` ho.

Poore number: `nodes` 1 se 12, `points` 1 se 40, `local` 0 se 20. `k` list se bada ho to saare items rakhe jaate hain, par `cost` me poora `k` ginta hai. **Jo bhi design tikta hai wo sahi hai.** Neeche diye `spot(x)`, `simulate(need, design)` aur `report(need, design)` call kar sakte ho.

**Java, C++ aur JavaScript me.**

- Java aur C++: `need` ek object hai jisme wahi naam hain, jaise `need.node_rps`. `items` me do-do numbers ki rows hain. `Design` lautao, ya jab koi design na tike to `null` (Java) ya `nullopt` (C++).
- JavaScript: `need` ek object hai. `{ nodes, points, local }` ya `null` lautao.
- Java me `spot`, `simulate` aur `report` `Simulator` ke andar hain.
