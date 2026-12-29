Ek file ko `n` counters se order me guzarna hai: `1, 2, ..., n`. Wo roz ek counter par hoti hai, aur us din counter `i` par theek ek baat hoti hai:

- `f[i]` percent probability se counter `i + 1` par jaati hai (counter `n` ke baad kaam khatam, is jagah ko `n + 1` kaho);
- `s[i]` percent probability se counter `i` par hi rehti hai;
- warna wapas counter `b[i]` (`b[i] ≤ i`) par bhej di jaati hai aur wahan se har counter dobara paar karna padta hai.

Har din independent hai. `q` sawaalon ke liye: **file abhi counter `x` par hai, to pehli baar `y` tak pahunchne me expected kitne din lagenge** (`x < y ≤ n + 1`)? Expected matlab probability wala average.

Har jawab fraction `a/b` hai. `a * b^(-1)` modulo `998244353` do, jahan `b^(-1)` ko `b` se multiply karne par `1` milta hai.

Function `counterDays(n, f, s, b, queries)` likho (Python aur C me: `counter_days`) jo jawab usi order me lautaye.
