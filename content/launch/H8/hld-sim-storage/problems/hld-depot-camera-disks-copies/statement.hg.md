**Bus depot ke cameras ki recordings ka store design karo: batao kaunsa disk type khareedna hai, kitni disks, aur har recording ki kitni copies rakhni hain.** `plan(need)` likho. Wo `{"type": i, "disks": d, "copies": c}` lautata hai. Agar ek bhi design aisa na ho jo saari zarooratein poori kare, to `None` lautao.

`need` ek dict hai. `cameras` cameras me se har ek roz `gb_day` GB record karta hai, aur sab kuch `years` saal rakha jaata hai, har saal 365 din ka. `types` me har disk type `[tb, price, fail_percent]` hai: ek disk ki jagah, uska daam rupees me, aur saal bhar me aisi kitne percent disks fail hoti hain. `type` is list me number hai, 0 se. 1 TB matlab 1000 GB. Saari disks ek hi type ki hain, aur `disks` saari copies ko milakar ginti hai. Simulator aise chalta hai, bina kisi rounding ke:

- **Space.** `data = cameras * gb_day * 365 * years` GB. Copies ko `data * copies` GB chahiye.
- **Rebuild.** Disk fail ho to nayi disk baaki copies se bhari jaati hai, har ghante `rebuild_gb` GB. Yaani `hours = tb * 1000 / rebuild_gb`.
- **Loss.** `p = fail_percent / 100` lo. Saal bhar me ek recording khone ka chance `loss = copies * p * (p * hours / 8760) ** (copies - 1)` hai. Recording tab khoti hai jab uski ek copy ki disk fail ho, aur rebuild poora hone se pehle baaki saari copies ki disks bhi fail ho jaayein. 1 copy ke saath ye `p` hai.

Design tab tikta hai jab ye paanchon sach hon:

- `space`: copies saari disks ki jagah ka zyada se zyada 80% bharein;
- `apart`: `disks` kam se kam `copies` jitni hon, taaki ek recording ki har copy alag disk par rahe;
- `loss`: `loss` zyada se zyada `1 / loss_one_in` ho;
- `rack`: `disks` zyada se zyada `slots` hon; rack me itni hi disks lag sakti hain;
- `cost`: `disks * price` zyada se zyada `budget` ho.

Ranges: `type` list me ek jagah, `disks` 1 se 1000, `copies` 1 se 4, poore number. **Jo bhi design tikta hai wo sahi hai.** Simulator pehle se diya hua hai, tumhare function ke theek neeche; tum `simulate(need, design)` aur `report(need, design)` call kar sakte ho.

**Java, C++ aur JavaScript me.**

- Java aur C++: `need` ek object hai jisme wahi naam hain, jaise `need.gb_day`. `types` `DiskType` ki list hai, jisme `tb`, `price` aur `fail_percent` hain. `Design` lautao, ya jab koi design na tike to `null` (Java) ya `nullopt` (C++).
- JavaScript: `need` ek object hai, aur `types` me `[tb, price, fail_percent]` wali rows hain. `{ type, disks, copies }` ya `null` lautao.
- Java me `simulate` aur `report` `Simulator` ke andar hain.
- Exact fraction ek `Frac` hai, poore numbers se bana: Java aur JavaScript me `new Frac(80, 100)`, saath me `plus`, `minus`, `times`, `over`, `atMost`, `below` aur `up`; C++ me `Frac(80, 100)`, saath me `+`, `-`, `*`, `/`, `<`, `<=` aur `up`.
