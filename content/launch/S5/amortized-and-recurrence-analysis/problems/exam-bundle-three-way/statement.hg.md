Lucknow ke board exam evaluation centre me answer sheets **bundles** me aati hain. Head examiner Mrs. Bhatnagar ka `n` sheets ke bundle ke liye ek niyam hai, aur har examiner bhi yahi maanta hai:

- Jis examiner ko bundle milta hai wo us par **`n` minute** lagaati hai: wo jaanchti hai ki har sheet hai aur roll-number ke kram me hai.
- Phir wo use **teen chhote bundles** me baantti hai aur teen naye examiners ko deti hai: ek bundle `⌊n / 2⌋` sheets ka, ek `⌊n / 3⌋` ka aur ek `⌊n / 6⌋` ka (`⌊ ⌋` neeche round karta hai). Agar `n` 6 ka multiple nahi hai, to kuch sheets bach jaati hain; unhe wo khud check kar deti hai, aur usme koi extra time nahi lagta.
- `0` sheets ka bundle khaali hai: uski koi cost nahi aur wo baanta nahi jaata.

To `n` sheets ke bundle ka kul kaam hai

```text
work(0) = 0
work(n) = n + work(⌊n / 2⌋) + work(⌊n / 3⌋) + work(⌊n / 6⌋)     for n ≥ 1
```

Jaise, `work(1) = 1`, `work(2) = 2 + work(1) = 3`, `work(3) = 3 + work(1) + work(1) = 5`, aur `work(6) = 6 + work(3) + work(2) + work(1) = 6 + 5 + 3 + 1 = 15`.

Tumhe `t` bundle sizes milte hain. **Har `n` ke liye `work(n)` print karo, yaani saare examiners ke milakar kul minute.**

Ek recursive function `work(n)` likho (har language me, Python aur C bhi: `work`).

Bundles bahut bade ho sakte hain: `n` `10^15` tak. Tab examiners ke tree me lagbhag `3 · 10^15` log hote hain, to unhe ek-ek karke nahi dekh sakte. Par unme se bahut saaron ko **ek hi size** ke bundles milte hain, aur ek size ka jawab hamesha ek hi hota hai: har jawab pehli baar nikaalte hi yaad rakh lo. Jawab lagbhag `3.4 · 10^16` tak jaate hain, to 64-bit integers lo (JavaScript me jawabon ke liye `BigInt`). Recursion zyada se zyada lagbhag 50 calls gehri hai.
