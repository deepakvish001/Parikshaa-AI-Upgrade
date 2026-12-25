Metro board ke paas `n` mumkin stations ki list hai. Agar station `i` khulta hai, to wo saalon me `value[i]` lakh rupaye laata hai. Jab station nuksaan me hota hai tab value negative hoti hai.

`m` shartein hain. Shart `u w` ka matlab hai: station `u` tabhi khul sakta hai jab station `w` bhi khule. Shartein judti jaati hain: agar `w` ko teesra station chahiye, to wo bhi kholna padega. Do stations ko ek doosre ki zaroorat bhi ho sakti hai.

**Plan** stations ka aisa set hai jo koi shart nahi todta. Plan ki value uske stations ki values ka jod hai. Khaali set bhi ek plan hai, uski value `0` hai.

Board ke har member ka ek pasandida station hai aur sab ek hi sawaal poochte hain. **`1` se `n` tak har station `i` ke liye us plan ki sabse badi value nikaalo jisme station `i` khulta hai.** Har station ek alag sawaal hai: sirf station `i` kholna zaroori hai, baaki saare stations khul bhi sakte hain aur chhoot bhi sakte hain.

Aisa plan hamesha hota hai, kyunki saare stations kholne se koi shart nahi tootti. Jawab negative ho sakta hai.

Function `forcedPlans(n, value, needs)` likho (Python aur C me: `forced_plans`) jo `n` jawab lautaye.
