**Bijli company ki complaint line ke liye ek scaling rule chuno. Wahi rule normal din par, festival ke din par aur us din par bhi tikna chahiye jab ek zone band ho jaaye.** `rule(need)` likho. Wo `{"target": p, "least": n, "hold": k}` lautata hai. Agar ek bhi rule aisa na ho jo saari zarooratein poori kare, to `None` lautao. Rule ko pata nahi hota ki aaj kaunsa din hai.

`need` ek dict hai. `days` me `"normal"`, `"festival"` aur `"outage"` ke liye har 10-minute slot ki calls hain, teeno me utne hi slots. Ek server ek slot me zyada se zyada `per_server` calls uthata hai.

Har din naye sire se shuru hota hai. Slot `i` me, 0 se ginte hue, ye steps isi kram me hote hain:

1. **Fleet.** `fleet[i]` in sab me se sabse bada hai: `least`, aur pichhle `hold + 1` slots ke `want`, yaani `want[i - 1]` se peeche `want[i - 1 - hold]` tak. Slot 0 se pehle kuch nahi hota, isliye `fleet[0]` ki value `least` hai.
2. **Live servers.** Aam taur par `live` ki value `fleet[i]` hai. Fleet `zones` zones me banti hai. Sirf outage wale din aur sirf slot `cut_at` me ek zone band hota hai, sabse bhara hua: tab `live` nikalta hai `fleet[i]` me se `fleet[i] / zones` (upar round karke) ghata kar. Agle slot tak wo servers baaki zones me phir lag jaate hain.
3. **Calls.** Live servers `live * per_server` tak calls uthate hain. Is slot ki baaki saari calls kho jaati hain; koi intezaar nahi karta.
4. **Rule.** `want[i]` utne servers hain jitne is slot ki calls lekar `target` percent busy rehte: `calls * 100 / (target * per_server)`, upar round karke. Khoyi hui calls bhi ginti me hain.

Rule tab tikta hai jab ye paanchon sach hon:

- `normal`, `festival`, `outage`: us din khoyi calls us din ke `lost_limit` se zyada na hon;
- `quota`: teeno dinon ke har slot me `fleet[i]` zyada se zyada `quota` ho. Isse badi fleet `quota` tak kaati nahi jaati: rule fail hota hai;
- `cost`: **normal** din ke saare `fleet[i]` ka jod, guna `price`, zyada se zyada `budget` ho.

Ranges: `target` 10 se 100, `least` 1 se 200, `hold` 0 se 8, poore number. Ye 163,800 rules hain, har ek ke liye teeno din chalana bahut zyada hai. **Jo bhi rule tikta hai wo sahi hai.** Tumhare function ke neeche wale program me simulator hai; tum `simulate(need, design)` aur `report(need, design)` call kar sakte ho.

**Java, C++ aur JavaScript me.**

- Java aur C++: `need` ek object hai jisme wahi naam hain, jaise `need.per_server`. `need.days` aur `need.lost_limit` map hain: Java me `need.days.get("outage")`, C++ me `need.days.at("outage")`. Rule ko `Design` bana kar lautao, ya jab koi rule na tike to `null` (Java) ya `nullopt` (C++).
- JavaScript: `need` ek object hai, aur `need.days.outage` padhte hain. `{ target, least, hold }` ya `null` lautao.
- Java me `simulate` aur `report` `Simulator` ke andar hain.
