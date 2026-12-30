**Ek dairy cooperative ke dashboard me paanch features hain (tank ka temperature, jama hua doodh, trucks, quality, kisaanon ka payment): tay karo ki kaun live gine jaayein aur kaun batch me, aur kitne workers kiraye par lene hain, ek hi budget me.** `plan(need)` likho. Wo ek design lautata hai. Agar ek bhi design aisa na ho jo paanchon zarooratein poori kare, to `None` lautao.

Design me saat poore number hain:

- `f1` se `f5`: har feature ka mode. `0` live hai. `1`, `2` aur `3` batch hain: run har 10, 60 ya 1440 minute me shuru hota hai;
- `batch_workers` aur `live_workers`, har ek 0 se 200.

`need["features"]` me paanch features ki list hai. Har ek me `events` har second, `scan_s` (1 batch worker ko ek run me lagne wale seconds), `run_price`, `stale_min` aur `exact` hain.

**Batch.** Aadhi raat ko **har** batch feature ka run ek saath due hota hai, isliye hum wahi samay dekhte hain. Runs `f1` se `f5` ke kram me, ek ke baad ek chalte hain. Har run par saare batch workers milkar kaam karte hain: usme `scan_s / batch_workers` seconds lagte hain. Run ke **khatam** hone ka samay = usse pehle ke saare batch runs ka samay + uska apna samay. 0 batch workers hon to koi run khatam nahi hota, isliye koi batch feature ho to `fresh` aur `done` dono fail hain.

**Live.** Live features live workers ko baant lete hain. Ek worker har second `worker_eps` events leta hai.

Kuch bhi round nahi hota. **Zarooratein:**

- `fresh`: har batch feature ke liye uska period aur uske aadhi raat wale run ke khatam hone tak ka samay milkar zyada se zyada `stale_min` minute ho. Live feature hamesha fresh hai;
- `done`: aadhi raat ka aakhri run zyada se zyada utne samay me khatam ho jitna batch features me sabse chhota period hai, warna runs jama hote jaate hain. Koi batch feature na ho to ye sach hai;
- `live`: saare live features ke `events` milkar `live_workers * worker_eps` ke 70% se zyada na hon;
- `exact`: `exact` 1 wala koi feature live na ho, kyunki kuch entries der se aati hain aur uska total baad me badal deti hain;
- `cost`: ek din ka kharch zyada se zyada `budget` ho. Saare prices ek din ke hain, sirf `run_price` ek run ka hai. Kharch in sab ka jod hai: har batch worker ka `batch_price`, har live worker ka `live_price`, 1 ya zyada feature live ho to ek baar `stream_price`, aur har batch feature ke har run ka `run_price` (din me 144, 24 ya 1).

**Jo bhi design tikta hai wo sahi hai.** Tum `simulate(need, design)` aur `report(need, design)` call kar sakte ho.

**Java, C++ aur JavaScript me.**

- Java aur C++: `need` ek object hai jisme wahi naam hain, jaise `need.worker_eps`. `need.features` ka har ek `Feature` hai. `Design` lautao, ya jab koi design na tike to `null` (Java) ya `nullopt` (C++).
- Java aur C++: `Design` ke `modes` me `f1` se `f5` tak isi order me hain.
- JavaScript: `need` ek object hai. `{ f1, f2, f3, f4, f5, batch_workers, live_workers }` ya `null` lautao.
- Java me `simulate` aur `report` `Simulator` ke andar hain, aur `Design` me `batch_workers` ka naam `batchWorkers` hai aur `live_workers` ka `liveWorkers`.
