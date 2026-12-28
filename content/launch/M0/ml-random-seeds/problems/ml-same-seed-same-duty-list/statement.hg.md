Ek school `k` dinon mein har din ke liye ek roll number chunta hai. Wahi bachcha board saaf karta hai. Chunne ka kaam computer ek **generator** se karta hai: ek chhoti machine jo ek ke baad ek random jaise dikhne wale numbers deti hai.

Machine ko ek poore number se shuru karte hain, jise **seed** kehte hain. Aage jo bhi niklega, wo seed se hi tay ho jaata hai. NumPy mein:

- `np.random.default_rng(seed)` ek nayi machine banata hai, jo ekdum shuruaat par hoti hai.
- `rng.integers(lo, hi, size=k)` machine `rng` se agle `k` poore numbers nikalta hai. Har number kam se kam `lo` hota hai aur `hi` se **chhota**. Ek hi number do baar aa sakta hai.

**`duty_lists(seed, k, lo, hi)` likho.** Ye `k` numbers wale teen arrays return karta hai:

1. `first`: seed se machine A banao aur `k` numbers nikalo.
2. `again`: **usi** seed se ek **nayi** machine B banao aur usse `k` numbers nikalo.
3. `more`: machine A par wapas jao, jo wahin hai jahan chhodi thi, aur uske agle `k` numbers nikalo.

Har list theek ek call `integers(lo, hi, size=k)` se nikalo. Function ke aas paas ka program cases padhta hai aur teeno lists print karta hai.
