Class `Ward` private fields ke saath likho, jahan bhare beds `0` se kam ya kul beds se zyada kabhi na hon.

- `Ward(int beds)`: `beds` beds wala ward, sab khaali.
- `boolean admit(int k)`: `k` patients ko beds do aur `true` lautaao.
- `boolean discharge(int k)`: `k` beds khaali karo aur `true` lautaao.
- `int used()`: kitne beds bhare.

Request refuse karo (`false`, kuch mat badlo) agar `k` `0` ya negative ho, `admit` ko khaali beds se zyada chahiye, ya `discharge` maujood patients se zyada maange. Group kabhi nahi toot-ta.

`main` likha hua hai. Wo do wards banata hai, requests chalata hai aur answers print karta hai.
