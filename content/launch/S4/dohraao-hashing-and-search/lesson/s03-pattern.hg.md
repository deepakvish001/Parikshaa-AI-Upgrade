Statement kabhi nahi kehta "hash map lagao". Wo clues deta hai. Unhe padhna seekho.

| Statement me clue | Auzaar | Kyun fit hai |
|---|---|---|
| "x kitni baar aata hai?", "exactly equal", "same values same counts ke saath" | counts ka hash map (ya values chhoti hon to `int` array) | har lookup O(1) hai |
| "Sum X wala pair", "kya partner pehle aa chuka hai?" | ab tak dekhi values ka hash map ya set | chalte hue `X - a` dhoondho |
| "Sum (ya count) theek T wala stretch", values negative ho sakti hain | prefix sum + hash map | `pre[r + 1] - pre[l] = T` matlab `pre[r + 1] - T` dhoondho |
| "Same letters doosre kram me", words ko group karo | signature: sorted word ya 26 counts | anagrams ki 1 key hoti hai |
| "a aur b ke beech", "zyada se zyada x", "k-th sabse chhota", bahut saare sawaal | ek baar sort, phir binary search | range 2 boundaries hai |
| "Kram ke baad padosi", sabse paas wala pair, gaps, k values hatao | sort, phir 1 scan | sort ke baad sabse accha partner bagal me hai |
| "Jitne zyada ho sake", "sabse kam", aisa choice jo abhi sabse accha lage | sort, phir greedy; exchange se saabit karo | swap kabhi bura nahi karta |
| "Sabse chhota x jo chal jaaye", "sabse bada x jo ab bhi chale" | jawab par binary search | agar x chalta hai, to x + 1 bhi chalta hai |
| 1 se 10^5 tak ki values ya kuch letters | counting sort ya count array | na hashing, na comparisons |

Jab 2 rows fit lagein, to 3 sawaal poochho:

1. **Exact match hai ya range?** Exact: hash map. Range ya kram ("zyada se zyada", "beech", "k-th"): sort aur binary search. Hash map ko kram ka kuch pata nahi.
2. **Kya jawab ek number hai jise main guess karke jaanch sakta hoon?** Agar check `ok(x)` aasaan aur monotone hai, to x par binary search.
3. **Kitne sawaal?** 1 sawaal: saada scan kaafi ho sakta hai. 10^5 sawaal: ek baar kharcha karo (map ya sort), phir har ek ka tez jawab do.

**Hal kiya udaharan 1: Charbagh ka platform.** Lucknow ka ek platform har train ka arrival minute likhta hai: 12 numbers, unsorted, repeats ke saath. 2 tarah ke sawaal hain. "Theek minute x par kitni trains aayi?" aur "minute a se minute b tak kitni aayi?"

Clues auzaaron ko baant dete hain. "Theek x" exact match hai: hash map se gino, aur har jawab 1 lookup hai. "a se b tak" range hai: hash map madad nahi kar sakta, kyunki 540 aur 541 alag-alag buckets me baithe hain. Ek baar sort karo, phir jawab `firstAtLeast(b + 1) - firstAtLeast(a)` hai, template se 2 binary searches. Brute force har sawaal ke liye saare n times scan karta hai: O(n · q), n = q = 10^5 ke liye lagbhag 10^10 kadam. Tez version O(n log n + q log n) hai.

Program har jawab ko us brute force se jaanchta hai. C++ me `cnt.find(x)` dekho: `cnt[x]` gayab minute ke liye ek khaali entry daal deta, aur har miss ke saath map badhta jaata.

> **Note:** `firstAtLeast(b + 1)` isliye chalta hai kyunki times integers hain. Real numbers par "zyada se zyada b" ke liye b se bade pehle value ko dhoondho.
