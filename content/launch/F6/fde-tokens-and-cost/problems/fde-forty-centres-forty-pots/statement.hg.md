Tuition company apna homework helper chaalis coaching centres ko bechti hai. Har centre ke paas har mahine ka ek gullak (pot) hai. Pehle mahine Kota ka ek centre ek tihaai upar chala gaya: bees bachchon ne ek hi second mein button dabaya, aur har call ko utna hi bacha paisa dikha. Isliye ab call jab tak chalti hai, apna sabse bura kharcha **hold** karti hai.

**Class `Budgets(limits, hold)` likho.** `limits` centre se uski monthly limit (paise) tak ka dict hai; jo centre usme nahi hai uski limit 0 hai. Time `at` UTC mein text hai, jaise `"2027-01-31T18:30:00Z"`, aur ek event se agle tak kabhi peeche nahi jaata.

- `start(call, centre, at, worst)`: kya ye call chal sakti hai? `worst` us centre ke abhi bache paise se zyada na ho to `True`, aur tab `worst` hold ho jaata hai. Warna `False`. Jis server ko reply nahi mili wo **usi** `call` ke saath phir poochta hai: pehla jawab dobara do aur kuch mat badlo.
- `finish(call, cost)`: call khatam. Uska hold hat jaata hai aur asli cost kharch hoti hai, chahe `worst` se zyada ho. Usi call ka doosra `finish` kuch nahi badalta, aur us call ka bhi nahi jo kabhi shuru nahi hui ya roki gayi.
- `top_up(centre, at, amount)`: centre ne extra paisa diya, sirf is mahine ke liye.
- `left(centre, at)`: limit plus top-ups, minus kharch, minus hold. Ye 0 se neeche ho sakta hai.

Asli duniya ke do rules:

- **Mahina India ka mahina hai** (UTC + 5:30). Call us mahine ki hai jisme wo shuru hui: uska hold aur cost sirf usi mahine ke pot ko chhute hain.
- Server mar sakta hai, aur tab `finish` kabhi nahi aata. Hold apne `start` ke baad `hold` seconds se **kam** time tak hi ginta hai; phir paisa wapas khula hai. `finish` phir bhi baad mein aaye to uski cost waise hi kharch hoti hai.
