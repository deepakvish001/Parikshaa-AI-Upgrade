Binary search sirf tab allowed hai jab jawab sach me F...F T...T (ya T...T F...F) chalein. Agar wo idhar-udhar uchhlein, to search wo hissa phenk deta hai jisme jawab hai, aur bina kisi warning ke galat number lautata hai. Isliye koi bhi code likhne se pehle 1 ya 2 seedhe sentences me bolo ki check monotonic **kyun** hai.

"sabse chhota x" ke liye sentence is roop ka hota hai: **"Agar x chalta hai, to x + 1 bhi chalta hai, kyunki wahi plan ab bhi chalta hai."** Wo plan dhoondho.

- **Scooter.** Agar range R 2 stops me town pahunchti hai, to range R + 1 bilkul wahi 2 stops use kar sakti hai: pehle chalaya har leg ab bhi pahunch me hai. To ok(R) true hai to ok(R + 1) bhi true.
- **Water tanks.** Agar har ghar kisi tank se d metres ke andar hai, to wahi tanks har ghar ko d + 1 metres ke andar rakhte hain.
- **Vans me packing**, ek fixed order me. Agar capacity c sab kuch m vans me bhej deti hai, to capacity c + 1 vans ko bilkul usi tarah load kar sakti hai.

"sabse bada x" ke liye sentence ulta hai: **"Agar x chalta hai, to x - 1 bhi chalta hai."**

- **Tea stalls.** Agar tum k stalls aise band kar sakte ho ki har gap kam se kam d ho, to usi band karne wale plan me har gap kam se kam d - 1 hai.

Aksar bas itna proof chahiye: x ke liye chalne wala 1 plan aasaan value ke liye bhi chalta hai. Tab F aur T mix nahi ho sakte, aur theek 1 jagah hai jahan wo milte hain.

**Jab ye monotonic nahi hota.** Kuch sawaal milte-julte lagte hain par is test me fail hote hain:

- "Kya range R ke saath stops ki **sabse kam** ginti **theek** 2 hai?" Ye R = 125 se true hai, aur R = 160 se aage phir false, kyunki tab 1 stop kaafi hai. Iski jagah "zyada se zyada 2" poochho.
- "Kya x ka total 7 se **divisible** hai?" Aisi property me koi order hi nahi.
- "Kya best value x par hai?" ek aise function ke liye jo upar jaata hai aur phir neeche. Wo pichhle chapter ka peak search hai, jawab par search nahi.

> **Note:** Ek jaldi wala test hai ek chhoti range ke har x ke liye `ok(x)` print karna, jaise hal kiya udaharan 1 apne jawab ke saath karta hai. `F F T F T T` jaisi row ka matlab hai tumhara sawaal, ya tumhara check, galat hai. Search karne se pehle use theek karo.
