Hospital ki claim file ko `n` counters se kram me guzarna hai: `1, 2, ..., n`. File roz ek counter par hoti hai, aur us din counter `i` par teen me se theek ek baat hoti hai:

- `f[i]` percent probability se sign hokar counter `i + 1` par jaati hai (counter `n` ke baad kaam khatam, is jagah ko `n + 1` kaho);
- `s[i]` percent probability se clerk "kal aana" bolta hai: file counter `i` par hi rehti hai;
- warna wo wapas counter `b[i]` (`b[i] ≤ i`) par bhej di jaati hai aur wahan se har counter dobara paar karna padta hai.

Har din independent hai. `q` sawaalon ke jawab do: **file abhi counter `x` par hai, to pehli baar `y` tak pahunchne me expected kitne din lagenge** (`x < y ≤ n + 1`)? Expected number matlab saare possible raaston ka average, har ek apni probability ke weight ke saath.

Har jawab ek fraction `a/b` hai. `a * b^(-1)` modulo `998244353` do, jahan `b^(-1)` ko `b` se multiply karne par `1` milta hai.

Function `counterDays(n, f, s, b, queries)` likho (Python aur C me: `counter_days`) jo jawab usi kram me lautaye.
