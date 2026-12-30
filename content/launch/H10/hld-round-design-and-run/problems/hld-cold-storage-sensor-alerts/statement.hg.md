**Wo pipeline design karo jo aaloo ke cold stores ki temperature readings store karti hai aur das second ke andar SMS se chetavni deti hai.** `plan(need)` likho. Wo `{"partitions": p, "workers": w, "batch": b, "checkers": c, "nodes": n}` lautata hai. Agar ek bhi design aisa na ho jo saari zarooratein poori kare, to `None` lautao.

`need` ek dict hai. `sensors` sensors har `every_s` seconds me ek ek reading bhejte hain: har second `r = sensors / every_s` readings.

- **Queue.** `p` partitions hain. Ek har second `part_rps` nayi readings andar leta hai; padhne ki seema nahi. Ek worker ya checker kai partitions padh sakta hai, par ek partition ko ek hi worker aur ek hi checker padhta hai.
- **Workers.** Ye readings barabar baantte hain aur store me `b` ke batches me likhte hain. Ek batch `m = call_ms + b * row_ms` ms leta hai, isliye poori speed par worker har second `1000 / m` batches likhta hai.
- **Alerts, jab `c` 0 ho.** Batch bharne tak reading `b * w / r` seconds rukti hai, phir `m` ms me worker use likh kar check karta hai.
- **Alerts, jab `c` 1 ya zyada ho.** Checkers queue khud padhte hain aur har reading 1 second baad check karte hain.
- Uske baad SMS `sms_s` seconds aur leta hai.
- **Store.** Ek node har second `node_writes` batches leta hai aur uski disk `node_gb` GB ki hai. 200 bytes ki readings 86,400 s wale `keep_days` din rakhi jaati hain; 1 GB 10^9 bytes hai.

Kuch bhi round nahi hota. Design tab tikta hai jab ye paanchon sach hon:

- `queue`: `r` zyada se zyada `p * part_rps` ho, aur `p` kam se kam `w` aur kam se kam `c` ho;
- `alerts`: SMS reading ke zyada se zyada 10 seconds baad pahunche; `c` 1 ya zyada ho to `r` bhi zyada se zyada `c * check_rps` ho;
- `catch_up`: store `away_s` seconds band rehne ke baad, saare workers poori speed par jama dher aur nayi readings, kul `r * (away_s + catch_s)`, `catch_s` seconds me likh lein;
- `store`: saare workers poori speed par likhein, jaise outage ke baad, tab bhi `n` nodes unke batches le lein, aur unki disks par rakhi hui saari readings aa jaayein;
- `cost`: `p * part_price + (w + c) * worker_price + n * node_price` zyada se zyada `budget` ho.

Ranges: `partitions`, `workers` 1 se 200, `batch` 1 se 500, `checkers` 0 se 200, `nodes` 1 se 100, poore number. **Jo bhi design tikta hai wo sahi hai.** Tum `simulate` aur `report` call kar sakte ho.

**Java, C++ aur JavaScript me.**

- Java aur C++: `need` ek object hai jisme wahi naam hain, jaise `need.part_rps`. `Design` lautao, ya jab koi design na tike to `null` (Java) ya `nullopt` (C++).
- JavaScript: `need` ek object hai. `{ partitions, workers, batch, checkers, nodes }` ya `null` lautao.
- Java me `simulate` aur `report` `Simulator` ke andar hain.
- Saari readings ke bytes 2^31 se aage jaate hain, isliye unhe `long` (`long long`) me gino, jaisa starter karta hai. JavaScript me number 2^53 tak exact hota hai, aur yahan itna kaafi hai.
- Exact fraction ek `Frac` hai, poore numbers se bana: Java aur JavaScript me `new Frac(80, 100)`, saath me `plus`, `minus`, `times`, `over`, `atMost`, `below` aur `up`; C++ me `Frac(80, 100)`, saath me `+`, `-`, `*`, `/`, `<`, `<=` aur `up`.
