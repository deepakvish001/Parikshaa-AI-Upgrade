Ek library issue records ki ek line rakhti hai. Har record ek book number hai, aur `0` ek **strike slip** hai. Clerk ko line ki ek window, positions `l` se `r`, milti hai aur wo us par ek baar left se right chalta hai. Har strike slip par:

1. slip hata di jaati hai;
2. jo record ab slip ki jagah se theek pehle hai, **window ke andar**, wo bhi hat jaata hai, agar koi ho;
3. jo record slip ke theek baad tha, window ke andar, wo bhi hat jaata hai agar wo book hai. Agar wo doosri slip hai to wo rehti hai aur agli baar usi ko dekha jaata hai.

Window ke bahar ke records ko kabhi nahi chhua jaata. Phir walk bache records par aage badhta hai.

**Method `strike(part)` likho.** `part` ek `LinkedList` ka `line.subList(l - 1, r)` hai, aur usme aapke badlaav `line` ko badalne chahiye. Aas paas ka program likha hua hai. Har window ke baad wo poori line mein bache records ki ginti print karta hai, aur ant mein line.
