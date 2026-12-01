n values wala ek sorted array `a` lo aur dhoondhne ke liye ek value x. Beech ka index `mid` chuno aur `a[mid]` ko x se compare karo. Sirf 3 cases hain:

1. `a[mid] == x`: mil gaya, ruk jao.
2. `a[mid] < x`: `mid` par ya uske baayen har value zyada se zyada `a[mid]` hai, to wo x se chhoti hai. x sirf `mid` ke **daayen** ho sakta hai.
3. `a[mid] > x`: isi tark se, x sirf `mid` ke **baayen** ho sakta hai.

Case 2 aur 3 me hum `mid` aur 1 poori side phenk dete hain. Sorting hi ise surakshit banati hai: 1 comparison humein array ke poore aadhe ke baare me batata hai, sirf 1 cell ke baare me nahi.

**Kitni baar dekhna?** Har baar dekhne ke baad range ka zyada se zyada aadha bachta hai. n = 1000 candidates se shuru karo. 1 baar dekhne ke baad zyada se zyada 500 bachte hain, phir 250, 125, 62, 31, 15, 7, 3, 1, aur phir 0. To 10 baar dekhna hamesha kaafi hai. General roop me ginti ye hai ki n ko 0 tak pahunchne se pehle kitni baar aadha kar sakte ho, yaani floor(log2 n) + 1.

| bache candidates | 1000 | 500 | 250 | 125 | 62 | 31 | 15 | 7 | 3 | 1 |
|---|---|---|---|---|---|---|---|---|---|---|
| kitni baar dekhne ke baad | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |

`a[mid]` ko har baar dekhne ko hum **probe** kehte hain. Search O(log n) probes leta hai, aur har probe O(1) hai, to time O(log n) hai aur extra memory O(1).

**Aadha karne ka idea kahan chalta hai?** Sirf numbers ke arrays par nahi. Ye har us cheez par chalta hai jahan kisi position ke baare me haan/na test "na, na, na, ..., haan, haan, haan" ho: ek baar haan hua, to haan hi rehta hai. Sorted array me "kya `a[i] >= x` hai?" theek aisa hi test hai. Aage ke chapters yahi idea index ki jagah ek number par lagate hain, jaise "sabse chhoti speed jo time par khatam kare". Abhi hum sorted arrays par rehte hain.

**Aadha karna kya nahi kar sakta.** Ye unsorted array me value nahi dhoondh sakta, aur 1 probe me "x kitni baar aata hai?" ka jawab nahi de sakta. Ginti ke liye 2 boundaries chahiye, jo library wala section dikhata hai.
