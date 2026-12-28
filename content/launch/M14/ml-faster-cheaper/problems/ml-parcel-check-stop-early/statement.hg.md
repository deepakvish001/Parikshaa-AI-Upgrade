Ek parcel company ka phone app tay karta hai ki parcel ko haath se check karna hai ya nahi. Wo `m` chhote sawaalon ke points jodta hai. Sawaal `j` ke `k` jawab ho sakte hain, aur jawab `a` par `points[j, a]` points milte hain, ek whole number jo negative bhi ho sakta hai. Parcel ka score hai

$$S = \text{start} + \sum_{j=0}^{m-1} \text{points}[j, a_j]$$

$S \ge 0$ ho to decision `1` (haath se check) hai, warna `0`.

Har sawaal battery khaata hai. Isliye app sawaal ek ek karke poochta hai aur **tabhi ruk jaata hai jab bache hue sawaal decision nahi badal sakte**, unke jawab kuch bhi hon:

- `1` ke saath ruko agar ab tak ka score plus har bache sawaal ke **sabse chhote** points kam se kam 0 ho;
- `0` ke saath ruko agar ab tak ka score plus har bache sawaal ke **sabse bade** points 0 se neeche ho.

App ye pehle sawaal se pehle bhi dekhta hai, isliye kisi parcel ko 0 sawaal lag sakte hain. Har sawaal ke `k` jawabon mein se koi bhi aa sakta hai.

Kram saare parcels ke liye ek hi hai. Sawaal ka **spread** uske sabse bade points minus sabse chhote points hai. Sawaal sabse bade spread se sabse chhote ki taraf jaate hain; spread barabar ho to chhota index pehle.

**`settle_early(points, start, answers)` likho.** `points` shape `(m, k)` ka integer array hai, `start` ek whole number, aur `answers` shape `(n, m)` ka integer array jismein values 0 se `k - 1` tak hain; column `j` sawaal `j` ka hai. Length `n` ke do arrays return karo: decisions, aur har parcel ke liye kitne sawaal pooche gaye. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
