**Ek class `RateStore` likho jo mandi ki har fasal ka sabse naya rate rakhe, memory ki ek chhoti table me aur disk ki sorted files me.**

Program ek `RateStore(limit, disk)` banata hai. Disk ki ek file ko run kehte hain. Wo ek baar likhi jaati hai aur kabhi badalti nahi.

- `put(crop, rate)`: memory table me crop ka rate set karo. Jo crop table me pehle se hai use naya rate milta hai aur wo aur jagah nahi leta. Iske baad agar table me `limit` alag crops ho jaayein, to table ko turant disk par naye run ki tarah likho, aur table khaali karo.
- `get(crop)`: sabse naya rate lautao, ya `None` agar crop kabhi put nahi hua.

**Disk.** `disk.write(pairs)` `(crop, rate)` ki list rakhta hai, crop ke hisaab se a se z tak sorted. Pehle run ka number `0` hai, agle ka `1`, aur aise hi aage. `disk.look(run, crop)` us run me crop ka rate lautata hai, ya `None`.

**Look dheema hai, aur program use ginta hai.** Isliye `get` aise chalta hai:

- Crop memory table me ho to bina look ke jawab do.
- Nahi to runs ko sabse naye se sabse purane tak dekho, aur pehle aise run par ruko jisme crop hai.
- Run ko bina look ke chhod do jab crop alphabet me uske pehle crop se pehle ya aakhri crop ke baad aata ho. Har run ke ye do naam likhte samay memory me rakho.

Jo rates disk par hain unhe memory me nahi rakhna hai.

**Java, C++ aur JavaScript me.**

- Pair `(crop, rate)` Java aur C++ me ek `Rate` hai (`new Rate(crop, rate)`, `Rate{crop, rate}`) aur JavaScript me object `{ crop, rate }`. `disk.write` Java me `List<Rate>`, C++ me `vector<Rate>` aur JavaScript me inhi objects ka array leta hai.
- `None` ki jagah `get` aur `disk.look` Java (type `Integer`) aur JavaScript me `null` lautate hain, aur C++ me `nullopt` (type `optional<int>`).
- C++: `Disk& disk` ko reference ki tarah rakho, jaise constructor ko milta hai. Copy ek alag object hoga.
