Tumhe bank branch ka roz ka net flow diya hai (jama minus nikasi, paise me). **Har branch ke liye `k` lagaatar dino ki har window ka median print karo**, din 1 se shuru wali window se aakhri din par khatam wali tak: `n − k + 1` numbers.

Window ka median uska `((k + 1) / 2)`-th sabse chhota value hai, neeche round karke (even `k` me **chhota** wala beech), barabar values alag gine jaate hain.

`t` branches hain. Ek branch ke liye `windowMedians(a, k)` function likho (Python aur C me: `window_medians`). Window `3 · 10^4` lambi ho sakti hai, isliye har ek ko dobara sort karna bahut slow hai. Values `−2 · 10^9` se `2 · 10^9` tak hain: 32-bit `int` me aati hain, par comparator me `Long.compare`, `Integer.compare` ya `<` use karo, subtraction kabhi nahi: fark `4 · 10^9` tak ja sakta hai, jo `2147483647` se bahut aage hai.
