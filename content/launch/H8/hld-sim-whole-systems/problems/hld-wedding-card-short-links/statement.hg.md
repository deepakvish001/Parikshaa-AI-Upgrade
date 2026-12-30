**Shaadi ke cards ke liye short-link service design karo: batao kitne servers, kitna cache aur kitne database shards kiraye par lene hain.** `plan(need)` likho. Wo `{"servers": s, "cache_gb": g, "shards": d}` lautata hai. Agar ek bhi design aisa na ho jo saari zarooratein poori kare, to `None` lautao.

Read ek link kholta hai; write naya link banata hai. `day` me din ke hisse hain, har ek `[hours, reads, writes]`: us hisse me `hours` ghante tak **har second** `reads` reads aur `writes` writes aate hain. Saare hours ka jod 24 hai. Simulator aise chalta hai:

- **Cache.** `hits` ek list hai, `[gb, percent]`, dono `[0, 0]` se badhte hue. Wo aakhri row dekho jiska `gb` `cache_gb` se zyada nahi hai: cache `percent` % reads ka jawab deta hai. Ye reads hit hain; baaki reads miss hain.
- **Servers.** Hit par server ka 1 unit kaam lagta hai. Miss par `miss_units` lagte hain, kyunki server database ka intezaar karta hai. Write par bhi `miss_units` lagte hain. Kaam barabar bantta hai, aur ek server har second `server_units` kar sakta hai.
- **Shards.** Har miss aur har write ek shard ke paas jaata hai aur 1 request gina jaata hai. Ye barabar bantte hain. Ek shard har second `shard_rps` requests le sakta hai.
- **Disk.** Din ka har write `link_bytes` bytes ka ek link store karta hai, aur links aise `keep_days` dinon tak rakhe jaate hain. Yaani saare shards milkar ek din ke writes × `keep_days` × `link_bytes` bytes rakhte hain, barabar bant kar. Ek shard me `shard_gb` GB hain; 1 GB yaani 1,000,000,000 bytes aur 1 ghanta yaani 3600 seconds.

Kuch bhi round nahi hota. Design tab tikta hai jab ye chaaron sach hon:

- `servers`: din ke har hisse me ek server `server_units` ka zyada se zyada 70% kaam kare;
- `shards`: din ke har hisse me ek shard `shard_rps` ka zyada se zyada 80% le;
- `disk`: shard ki disk zyada se zyada 75% bhari ho;
- `cost`: `servers * server_price + cache_gb * gb_price + shards * shard_price` zyada se zyada `budget` ho.

Ranges: `servers` 1 se 200, `cache_gb` 0 se 256, `shards` 1 se 64, poore number. **Jo bhi design tikta hai wo sahi hai.** Tum `simulate(need, design)` aur `report(need, design)` call kar sakte ho, jo tumhare function ke neeche hain.

**Java, C++ aur JavaScript me.**

- Java: `need` ek object hai jisme wahi naam hain, jaise `need.shard_rps`. `day` aur `hits` me numbers ki rows hain. `Design` lautao, ya jab koi design na tike to `null`. `simulate` aur `report` `Simulator` ke andar hain, aur `Design` me `cache_gb` ka naam `cacheGb` hai.
- C++: `need` wahi object hai, `hits` me pairs hain aur `day` ki har row ek `Part` hai jisme `hours`, `reads`, `writes` hain. `Design` ya `nullopt` lautao.
- JavaScript: `need` ek object hai. `{ servers, cache_gb, shards }` ya `null` lautao.
- Exact fraction ek `Frac` hai, poore numbers se bana: Java aur JavaScript me `new Frac(80, 100)`, saath me `plus`, `minus`, `times`, `over`, `atMost`, `below` aur `up`; C++ me `Frac(80, 100)`, saath me `+`, `-`, `*`, `/`, `<`, `<=` aur `up`.
