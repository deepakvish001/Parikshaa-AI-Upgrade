Do dukaanein positions `p1` aur `p2` par hain. **Function `nearestFirst(int home)` likho**, declaration `auto nearestFirst(int home)`. Ye khali `priority_queue<int, ...>` return karta hai jiska `top()` hamesha `home` ke sabse paas wala order (sadak par ek position) ho: sabse chhota `|x - shop|`. Barabar door hon to **chhoti position** `x` wala pehle. Lambda comparator ban sakta hai: uska type `decltype` se do aur lambda ko constructor mein pass karo.

Function ke aas paas ka program likha hua hai. Wo har dukaan ke liye ek queue banata hai aur dono ko saath saath use karta hai.
