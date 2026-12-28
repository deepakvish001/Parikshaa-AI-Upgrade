Ek railway office mein ek ladka counter se chai le jaata hai. Orders `arrive` wale seconds par aate hain, har order ek cup ka. Uski tray mein `cups` cup aate hain, aur jaakar wapas aane mein `trip` seconds lagte hain.

Jab bhi ladka counter par ho aur kam se kam ek cup intezaar mein ho, wo us pehle pal nikalta hai jab

- `cups` cup intezaar mein hon, **ya**
- sabse purana cup `patience` seconds ya zyada ruk chuka ho.

Wo sabse purane cup leta hai, jitne tray mein aa sakein. Jo order theek usi second aaye jab wo nikalta hai, wo intezaar mein gina jaata hai aur saath ja sakta hai. Agar wo second $s$ par nikla, to second $s + \text{trip}$ par wapas hai aur usi second phir nikal sakta hai. Second 0 par wo counter par hai. Ek cup ka intezaar = jis second wo nikla minus jis second order hua.

**`tray_report(arrive, cups, patience, trip)` likho.** `arrive` badhte kram mein 1-D integer array hai (barabar values ho sakti hain). Teen numbers return karo:

1. intezaar ka 50th percentile,
2. 95th percentile,
3. tray ka average fill: tray ke cups ko `cups` se bhaag do, aur saari trips par average lo.

$n$ intezaar ka $p$-th percentile wo hai jo badhte kram mein jagah $\lceil p \cdot n / 100 \rceil$ par hai, ginti 1 se. Do values ke beech average nahi lena. Input ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
