**Bug dhoondho.** Har school wale din `n` bachchon mein se `k` alag alag bachche lunch baantne mein madad karte hain. Bachchon ke numbers `0` se `n − 1` hain. Ek program `days` dinon ka plan ek saath banata hai.

**Seed** ek poora number hai jo random result ko tay karta hai, taaki office wahi plan dobara print kar sake. **Generator** seed se banta hai aur random picks ki ek lambi **stream** deta hai, ek ke baad ek. Office ne ye plan tay kiya tha:

- Stream `np.random.default_rng(seed)` wali hai.
- Har din ek call hai `rng.choice(n, size=k, replace=False)`: `k` alag alag bachche.
- Day 0 ko stream ke pehle picks milte hain. Baad ke har din ko wo picks milte hain jo pichhle din ke picks ke **theek baad** aate hain.

Kisi ne `lunch_helpers(seed, days, n, k)` likh rakha hai; wo tumhare editor mein hai. Wo plan return karta hai, yaani `(days, k)` shape ka array, aur `seen`, yaani kitne alag bachche kam se kam ek baar madad karte hain. Wo kabhi error dekar nahi rukta. Par dekho:

- 1 din ka plan sahi hai.
- `seed = 1`, 3 din, 5 bachche aur 2 helpers par wo teeno din `1 2` deta hai, aur `seen` 2 hai. Sahi plan hai `1 2`, phir `0 3`, phir `4 3`, aur `seen` 5 hai.
- 40 bachche, 3 helpers aur 200 din hon to 37 bachchon ki baari kabhi nahi aati.

**`lunch_helpers(seed, days, n, k)` ko theek karo** taaki wo tay kiye hue plan par chale. Function ke aas paas ka program sahi hai: use mat badlo.
