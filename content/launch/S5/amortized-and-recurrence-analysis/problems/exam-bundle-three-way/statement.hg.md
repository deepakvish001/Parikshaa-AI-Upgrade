Har `n` ke liye kul kaam nikaalo, jab `n` size ka bundle baar-baar teen chhote bundles me toot-ta hai.

```text
work(0) = 0
work(n) = n + work(⌊n / 2⌋) + work(⌊n / 3⌋) + work(⌊n / 6⌋)     for n ≥ 1
```

`⌊ ⌋` neeche round karta hai. `n` sheets ke bundle me **`n` minute** lagte hain, phir wo `⌊n / 2⌋`, `⌊n / 3⌋` aur `⌊n / 6⌋` sheets ke bundles me toot-ta hai. Bachi hui sheets (jab `n` 6 ka multiple nahi) ka koi extra time nahi. `0` sheets ka bundle kuch cost nahi karta aur toot-ta nahi.

Jaise `work(1) = 1`, `work(2) = 2 + work(1) = 3`, `work(3) = 3 + work(1) + work(1) = 5`, aur `work(6) = 6 + work(3) + work(2) + work(1) = 6 + 5 + 3 + 1 = 15`.

`t` sizes milte hain. **Har `n` ke liye `work(n)` print karo.**

Recursive function `work(n)` likho (har language me, Python aur C me bhi: `work`).

`n` `10^15` tak ho sakta hai, tab tree me lagbhag `3 · 10^15` nodes hote hain, ek-ek karke ghoomna namumkin. Inme se bahut saare **same size** ke hain, aur same size ka jawab hamesha same hota hai: har jawab pehli baar nikaalte hi yaad rakho. Jawab lagbhag `3.4 · 10^16` tak jaate hain, to 64-bit integers use karo (JavaScript me jawab ke liye `BigInt`). Recursion lagbhag 50 calls se gehri nahi.
