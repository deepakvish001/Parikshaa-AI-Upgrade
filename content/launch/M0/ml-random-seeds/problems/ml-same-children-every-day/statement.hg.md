`lunch_helpers(seed, days, n, k)` ko theek karo taaki wo tay plan follow kare.

Har din `n` me se `k` alag bachche (number `0` se `n − 1`) lunch serve karte hain, aur plan `days` dino ka hai. **seed** random result fix karta hai. Generator jo random picks ek ke baad ek deta hai wo uski **stream** hai.

Tay plan:

- Stream `np.random.default_rng(seed)` wali hai.
- Har din ek call `rng.choice(n, size=k, replace=False)` hai.
- Day 0 ko stream ke pehle picks milte hain. Har agle din ko pichhle din ke **theek baad** wale.

Function plan, shape `(days, k)` ka array, aur `seen` lautata hai, yaani kitne alag bachchon ne kam se kam ek baar help ki. Error kabhi nahi aata, par:

- 1 din ke liye plan sahi hai.
- `seed = 1`, 3 din, 5 bachche aur 2 helpers par teeno din `1 2` aata hai aur `seen` 2 hai. Sahi hai `1 2`, phir `0 3`, phir `4 3`, aur `seen` 5.
- 40 bachche, 3 helpers aur 200 din me 37 bachchon ki baari kabhi nahi aati.

Aas paas ka program sahi hai: use mat badalna.
