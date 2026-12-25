Ek radio show ki playlist shuru me khaali hai. Har gaane ka ek **beat code** hai. Tumhe `q` events milte hain:

- `1 x`: code `x` wala ek gaana jodo.
- `2 x`: code `x` wala ek gaana hatao (kam se kam ek playlist par hai).
- `3 x k`: listener code `x` maangta hai. Code `y` wala gaana **accha jamta hai** agar `gcd(x, y) ≤ k` ho.

**Har type 3 event ke liye batao playlist ke kitne gaane acche jamte hain.** Barabar codes alag gaane hain. Khaali playlist par jawab `0` hai. Kam se kam ek type 3 event hota hai.

Function `mixCounts(events)` likho (Python aur C me: `mix_counts`) jo jawab order me lautaye.
