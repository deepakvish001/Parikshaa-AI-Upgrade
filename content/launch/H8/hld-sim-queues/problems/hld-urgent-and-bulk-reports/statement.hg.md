**Hospital lab ka report sender design karo: batao kitne workers sirf urgent reports bhejenge, kitne dono kism ki, aur bulk bundle kitne bade pieces me kaata jaayega.** `plan(need)` likho. Wo `{"urgent_only": u, "shared": s, "piece": p}` lautata hai. Agar ek bhi design aisa na ho jo saari zarooratein poori kare, to `None` lautao.

`need` ek dict hai. `arrivals[m]` me `[urgent, bundles]` hai, yaani minute `m` me kya aata hai, minute `0` se. Urgent report bhejne me 1 minute lagta hai. Ek bundle bhejne me `bulk_work` minute lagte hain. Use `p` minute ke pieces me kaata jaata hai; aakhri piece me jo bacha wo hota hai, aur `p` agar `bulk_work` ke barabar ya zyada ho to bundle ek hi piece hai. Har piece me pehle connection kholne ke `open_time` minute bhi lagte hain. Har minute me ye steps isi kram me hote hain:

1. **Khaali hona.** Jis worker ne minute `x` me `L` minute ka kaam liya wo minute `x + L` me phir khaali hai. **Shuru hua kaam kabhi beech me nahi rukta.**
2. **Aana.** Urgent reports urgent queue me lagti hain. Naye bundles ke saare pieces bulk queue me lagte hain, ek ke baad ek bundle.
3. **Lena.** Har khaali worker zyada se zyada ek kaam leta hai. Pehle sirf-urgent workers sabse purani urgent reports lete hain. Phir shared workers bachi hui urgent reports lete hain. Jo shared workers ab bhi khaali hain wo sabse purane pieces lete hain.

Aakhri row ke baad kuch naya nahi aata, aur minutes tab tak chalte hain jab tak sab chala na jaaye. Jo kaam minute `a` me aaya aur minute `x` me liya gaya wo `x + L - a` minute me poora hota hai. Urgent report ke liye `L` 1 hai, piece ke liye `open_time` plus uski lambai.

Design tab tikta hai jab ye teeno sach hon:

- `urgent`: har urgent report zyada se zyada `urgent_limit` minute me poori ho;
- `bulk`: har piece zyada se zyada `bulk_limit` minute me poora ho;
- `cost`: `u * urgent_price + s * shared_price` zyada se zyada `budget` ho.

Ranges: `urgent_only` 0 se 30, `shared` 1 se 30, `piece` 1 se 30, poore number. **Jo bhi design tikta hai wo sahi hai.** Program me simulator hai; tum `simulate(need, design)` aur `report(need, design)` call kar sakte ho.

**Java, C++ aur JavaScript me.**

- Java aur C++: `need` ek object hai jisme wahi naam hain, jaise `need.bulk_work`. `arrivals` me do-do numbers ki rows hain. `Design` lautao, ya jab koi design na tike to `null` (Java) ya `nullopt` (C++).
- JavaScript: `need` ek object hai. `{ urgent_only, shared, piece }` ya `null` lautao.
- Java me design ke `urgent_only` ka naam `urgentOnly` hai, aur `simulate` aur `report` `Simulator` ke andar hain.
