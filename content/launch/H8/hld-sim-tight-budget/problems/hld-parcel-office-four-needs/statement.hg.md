**Ek railway zone har baar parcel chadhne ya utarne par ek scan store karta hai: aisa design dhoondo jo kaafi sasta ho aur chaaron zarooratein poori kare, jahan ek jagah bachat karo to koi doosri zaroorat bigadti hai.** `plan(need)` likho. Wo ek design lautata hai. Agar ek bhi design aisa na ho jo chaaron zarooratein poori kare, to `None` lautao.

Design me chaar poore number hain:

- `machines` (1 se 100): ye har second `scans` scans barabar baant leti hain;
- `disks` (1 se 12): **har** machine me itni disks, har ek `disk_gb` GB ki;
- `batch` (1 se 200): har machine memory me itne scans jama karti hai, phir unhe ek saath disk par likhti hai;
- `zip`: list `zips` me ek jagah, 0 se. Uski row `[left, us]` ka matlab: zip ke baad scan apne size ka `left` percent reh jaata hai, aur har scan par `us` microseconds ka extra kaam lagta hai.

**Machine kaise chalti hai**

1. Batch bharta hai. Uska pehla scan baaki `batch - 1` scans ka intezaar karta hai. Wo har second `scans / machines` ki raftaar se aate hain. `batch` 1 ho to koi intezaar nahi karta.
2. Machine bhare batch par kaam karti hai: `work = batch * (scan_us + us) + batch_us` microseconds.
3. Ek machine par har second `scans / (machines * batch)` batches bante hain. `busy` = ye ginti × `work` (seconds me). Bhara batch `work / (1 - busy)` ke baad disk par hota hai. `busy` 1 ya zyada ho to machine saath nahi de paati aur `fresh` fail hai.

1 second me 1000 ms ya 1,000,000 microseconds hote hain. Kuch bhi round nahi hota.

**Chaar zarooratein**

- `fresh`: step 1 ka intezaar aur step 3 ka samay milkar zyada se zyada `limit_ms` ho;
- `power_cut`: bijli jaane par har machine apni memory ke zyada se zyada `batch - 1` scans khoti hai. Kul `machines * (batch - 1)` zyada se zyada `lose` ho;
- `room`: `total_gb` zip se pehle saare scans ka size hai. Saari machines ki disks milkar uska kam se kam `left` percent rakh sakein;
- `cost`: `machines * (machine_price + disks * disk_price)` zyada se zyada `budget` ho.

**Jo bhi design tikta hai wo sahi hai.** Tum `simulate(need, design)` aur `report(need, design)` call kar sakte ho.

**Java, C++ aur JavaScript me.**

- Java aur C++: `need` ek object hai jisme wahi naam hain, jaise `need.scan_us`. `zips` me do-do numbers ki rows hain. `Design` lautao, ya jab koi design na tike to `null` (Java) ya `nullopt` (C++).
- JavaScript: `need` ek object hai. `{ machines, disks, batch, zip }` ya `null` lautao.
- Java me `simulate` aur `report` `Simulator` ke andar hain.
- Exact fraction ek `Frac` hai, poore numbers se bana: Java aur JavaScript me `new Frac(80, 100)`, saath me `plus`, `minus`, `times`, `over`, `atMost`, `below` aur `up`; C++ me `Frac(80, 100)`, saath me `+`, `-`, `*`, `/`, `<`, `<=` aur `up`.
