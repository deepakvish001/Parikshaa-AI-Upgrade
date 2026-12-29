Tumhe grid par `n` ghar diye hain; ghar `i` `(x[i], y[i])` par hai. Ek tank poore number coordinates wale point `(X, Y)` par banega, jahan koi ghar bhi ho sakta hai. Ghar `i` tak pipe `|x[i] − X| + |y[i] − Y|` metre lambi hai.

**Saari pipes ki sabse kam kul lambai, aur kitne points `(X, Y)` wo total dete hain, print karo.**

Ek hi point par kai ghar ho sakte hain; har ek ko apni pipe chahiye.

`kthSmallest(a, k)` aur `bestOnLine(a)` functions likho (Python aur C me: `kth_smallest`, `best_on_line`). `5 · 10^4` ghar ho sakte hain jinke coordinates `10^6` tak ke size ke hain, isliye har ghar ko tank maan kar try karna bahut slow hai. Best points ki ginti `2^31` paar kar sakti hai: 64-bit integers use karo.
