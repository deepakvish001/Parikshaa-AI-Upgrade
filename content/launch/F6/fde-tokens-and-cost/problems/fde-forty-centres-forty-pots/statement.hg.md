Har coaching centre ka monthly budget (**pot**) rakho, aur har call jab tak chale uska sabse bura kharcha **hold** karo.

Tuition company apna homework helper chaalis centres ko bechti hai. Ek centre apne budget se ek tihaai upar chala gaya: bees bachchon ne ek hi second mein button dabaya, aur har call ko utna hi bacha paisa dikha.

**Class `Budgets(limits, hold)` likho.** `limits` centre se uski monthly limit (paise) tak ka dict hai; jo centre usme nahi hai uski limit 0 hai. Time `at` UTC mein text hai, jaise `"2027-01-31T18:30:00Z"`, aur ek event se agle tak kabhi peeche nahi jaata.

- `start(call, centre, at, worst)`: `worst` us centre ke abhi bache paise se zyada na ho to **`True` return karo** aur `worst` hold karo. Warna `False`. **Wahi** `call` phir se pooche to pehla jawab dobara do aur kuch mat badlo.
- `finish(call, cost)`: hold hat jaata hai aur asli cost kharch hoti hai, chahe `worst` se zyada ho. Doosre `finish` par kuch nahi badalta, aur tab bhi nahi jab call kabhi shuru nahi hui ya roki gayi.
- `top_up(centre, at, amount)`: centre ne extra paisa diya, sirf is mahine ke liye.
- `left(centre, at)`: limit plus top-ups, minus kharch, minus hold **return karo**. Ye 0 se neeche ho sakta hai.

Do aur rules:

- **Mahina India ka mahina hai** (UTC + 5:30). Call us mahine ki hai jisme wo shuru hui: uska hold aur cost sirf usi mahine ke pot ko chhute hain.
- Server mar sakta hai, aur tab `finish` kabhi nahi aata. Hold apne `start` ke baad `hold` seconds se **kam** time tak hi ginta hai; phir paisa wapas khula hai. `finish` phir bhi baad mein aaye to uski cost waise hi kharch hoti hai.
