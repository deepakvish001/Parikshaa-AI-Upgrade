Is chapter ke har search ki shakal ek jaisi thi. Humne ek haan/na sawaal `ok(i)` likha aur check kiya ki uske jawab F…F T…T ya T…T F…F chalte hain. Phir template ne boundary dhoondh li. Aisa sawaal **predicate** hai, aur use pehchaanna seekhna is chapter ki asli skill hai. 4 steps ka nuskha:

1. **Jawab ko boundary ki tarah bolo**: "sabse chhota i jiske liye ...", ya "sabse bada i jiske liye ...".
2. **Check karo ki predicate monotone hai.** Agar `ok(i)` true hai, to kya `ok(i + 1)` bhi true hai? Ek chhote example se ise todne ki koshish karo, repeats aur barabar padosiyon ke saath.
3. **`lo`, `hi` aur default chuno.** Range me jawab hona chahiye. Default batata hai ki "koi true nahi" ka matlab kya hai.
4. **Template chalao**, aur `ans` use karne se pehle default check karo.

| sawaal | predicate | shakal |
|---|---|---|
| x ki pehli copy | `a[i] >= x` | F…F T…T |
| x ki aakhri copy | `a[i] <= x` | T…T F…F |
| rotated array ka turn, bina repeats | `a[i] <= a[n - 1]` | F…F T…T |
| bitonic array ka peak | `a[i] > a[i + 1]` | F…F T…T |
| 2 sorted arrays ka k-th | `B[k - i - 1] <= A[i]` | F…F T…T |
| kam se kam k buses wala pehla minute | `t / 7 + t / 11 >= k` | F…F T…T |

Aakhri row alag hai. Iska t kisi array ka index nahi: ye ek **minute** hai, 1 se 10^18 tak. Template ko farak nahi padta. Use sirf ek range aur ek monotone predicate chahiye. **Predicate program** ise hal karta hai: depot A har 7 minute me ek bus bhejta hai aur depot B har 11 me, aur hume wo pehla minute chahiye jab tak kam se kam k buses nikal chuki hon. k = 10 ke liye jawab minute 44 hai: tab tak 6 + 4 = 10 buses nikal chuki hain, aur minute 43 par sirf 9. k = 10^17 ke liye jawab 427777777777777779 hai, 60 probes me mila. 2^60 lagbhag 1.15 · 10^18 hai, to lagbhag 60 probes poori range dhak lete hain.

Range itni badi ho to 2 cheezein badalti hain. `lo`, `hi`, `mid` aur `ans` C++ me `long long` aur Java me `long` hone chahiye, kyunki `int` 2147483647 par ruk jaata hai. Aur `mid = lo + (hi - lo) / 2` zaroori ban jaata hai: yahan `lo + hi` abhi fit hota hai, par jaise hi `hi` 9.2 · 10^18 ke paas ho sakta hai, nahi hoga.

**partition_point.** Array par C++ tumhare liye search chala sakta hai. `partition_point(b, e, p)` maanta hai ki `p` pehle hisse par true hai aur uske baad false, aur wo pehla element lautata hai jahan `p` false hai. To `ok` ka first true paane ke liye `ok` ka **ulta** do. Predicate program ye minutes ki ek chhoti list par karta hai: `buses(t) < 6` ke saath `partition_point` minute 33, index 3 par pahunchta hai. Java me aisi koi call nahi; `ans` wala wahi loop 6 lines me ye kar deta hai. Agla chapter, `binary-search-on-answer`, poora isi tarah ke value par search ke baare me hai, jaise yahan ka minute.
