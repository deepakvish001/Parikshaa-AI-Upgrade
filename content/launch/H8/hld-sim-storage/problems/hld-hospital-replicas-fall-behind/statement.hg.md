**Hospital ki appointment desk ka database design karo: batao kaunsi machine kiraye par leni hai, kitni read replicas, aur primary unhe apne writes kitni der me bhejega.** `plan(need)` likho. Wo `{"machine": i, "replicas": r, "batch_ms": b}` lautata hai. Agar ek bhi design aisa na ho jo saari zarooratein poori kare, to `None` lautao.

`need` ek dict hai. `machines` me types `[units, price]` ki tarah likhe hain: ek machine ek second me kitni work units kar sakti hai, aur uska daam rupees me. Primary aur saari replicas ek hi type `machine` ki hain, jo is list me number hai, 0 se. Ek read 1 unit leta hai. Simulator aise chalta hai, bina kisi rounding ke:

- **Writes.** Har second `writes` aate hain. Har ek primary par `write_units` units leta hai **aur har replica par bhi utni hi units**.
- **Primary.** Wo writes leta hai, aur staff ke har second ke `desk` reads, jinhe sabse naya data dikhna chahiye.
- **Replicas.** Wo patients ke har second ke `lookups` reads barabar baant leti hain. Har `batch_ms` ms par primary ek batch bhejta hai, khaali ho tab bhi. Batch lene me har replica ko `batch_units` units aur lagti hain, yaani har second `batch_units * 1000 / batch_ms` units. Batch bhejne ka primary par koi kharch nahi.
- **Busy.** Har machine ka `busy` uske har second ke kaam ki units ko `units` se bhaag dene par milta hai.
- **Behind.** Replica `batch_ms + apply_ms / (1 - busy)` ms peeche hoti hai; yahan `busy` replica ka hai, primary ka nahi. `busy` 1 ya zyada ho to wo primary ko kabhi pakad nahi paati, aur `behind` fail hota hai.

Design tab tikta hai jab ye chaaron sach hon:

- `primary`: primary ka `busy` zyada se zyada 70% ho;
- `replicas`: replica ka `busy` zyada se zyada 80% ho;
- `behind`: replica zyada se zyada `limit_ms` ms peeche ho;
- `cost`: `(1 + replicas) * price` zyada se zyada `budget` ho.

Ranges: `machine` list me ek jagah, `replicas` 1 se 60, `batch_ms` 1 se 500, poore number. **Jo bhi design tikta hai wo sahi hai.** Simulator pehle se diya hua hai, tumhare function ke theek neeche; tum `simulate(need, design)` aur `report(need, design)` call kar sakte ho.

**Java, C++ aur JavaScript me.**

- Java aur C++: `need` ek object hai jisme wahi naam hain, jaise `need.write_units`. `machines` `Machine` ki list hai, jisme `units` aur `price` hain. `Design` lautao, ya jab koi design na tike to `null` (Java) ya `nullopt` (C++).
- JavaScript: `need` ek object hai, aur `machines` me `[units, price]` wali rows hain. `{ machine, replicas, batch_ms }` ya `null` lautao.
- Java me `simulate` aur `report` `Simulator` ke andar hain.
- Java ke `Design` me `batch_ms` ka naam `batchMs` hai.
- Exact fraction ek `Frac` hai, poore numbers se bana: Java aur JavaScript me `new Frac(80, 100)`, saath me `plus`, `minus`, `times`, `over`, `atMost`, `below` aur `up`; C++ me `Frac(80, 100)`, saath me `+`, `-`, `*`, `/`, `<`, `<=` aur `up`.
