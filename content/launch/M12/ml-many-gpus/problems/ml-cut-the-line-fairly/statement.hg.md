Ek network mein `L` layers tay kram mein hain. Use padosi layers ke groups mein kaata jaata hai, aur har group apne alag shed mein jaata hai; sheds ek line mein khade hain. Har group mein kam se kam ek layer hai, aur zyada se zyada `most` sheds hain.

- Layer `i` ko ek parcel ke liye `time[i]` seconds aur `memory[i]` units jagah chahiye. Ek shed ki saari layers milkar zyada se zyada `limit` units le sakti hain.
- Line agar layer `i` ke theek baad kaati jaaye, to us cut ke dono sheds har parcel par `belt[i]` seconds khote hain: pehle wala belt par chadhane mein, baad wala utaarne mein. `belt` ki aakhri value kisi cut ki nahi hai aur hamesha 0 hai.
- To ek shed ko ek parcel ke liye apni layers ka time chahiye, plus usse pehle ke cut aur baad ke cut ka belt time, jahan cut ho.

Saari belts ek saath, ek hi taal (beat) par chalti hain. Beat utni lambi hai jitna sabse dheeme shed ka time. Har beat mein har parcel ek shed aage badhta hai. Isliye `m` parcels ka order `k` sheds se beat $B$ ke saath itne seconds mein pura hota hai:

$$(m + k - 1) \cdot B$$

Zyada sheds beat ko chhota kar sakte hain, par line lambi hoti hai, aur har cut bhi time leta hai.

Alag alag size ke kai orders khade hain, aur har ek ke liye line naye sire se kaati ja sakti hai.

**`sheds_for_orders(time, memory, belt, limit, most, orders)` likho.** Pehle teen 1-D integer arrays hain, length `L`; `orders` 1-D integer array hai jisme har order ka size `m` hai. Har order ke liye sabse achhi kataai ke sheds ki ginti aur finish time return karo. Agar sheds ki kai ginti wahi sabse kam time dein, to **sabse kam** sheds lo. Agar koi kataai memory limit mein na aaye, to har order ke liye 0 sheds aur time −1 return karo. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
