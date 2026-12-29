Random poore numbers ki teen lists nikaalo, ye dikhane ke liye ki seed aur generator kaise chalte hain.

**Generator** ek ke baad ek random jaise numbers deta hai. Jis **seed** se shuru karte ho wo aage nikalne wala sab kuch fix kar deta hai.

- `np.random.default_rng(seed)` bilkul shuruaat par khada naya generator banata hai.
- `rng.integers(lo, hi, size=k)` `rng` se agle `k` poore numbers leta hai. Har ek `lo` ya zyada aur `hi` se **kam**. Numbers repeat ho sakte hain.

**`duty_lists(seed, k, lo, hi)` likho.** **`k` numbers wale teen arrays return karo:**

1. `first`: seed se generator A banao aur `k` numbers lo.
2. `again`: **same** seed se **naya** generator B banao aur usse `k` numbers lo.
3. `more`: A par wapas jao, jo wahin ruka hai, aur uske agle `k` numbers lo.

Har list theek ek call `integers(lo, hi, size=k)` se lo. Aas paas ka program cases padhta hai aur teeno lists print karta hai.
