Ek lambi sadak par mithai ki do dukaanein hain, positions `p1` aur `p2` par. Har dukaan ke apne waiting orders hain, aur har order sadak par ek position hai. Dukaan hamesha **apne sabse paas wala order** deliver karti hai: sabse chhota `|x - shop|`. Do orders barabar door hon to **chhoti position** `x` wala pehle jaata hai.

**Function `nearestFirst(int home)` likho**, jiska declaration `auto nearestFirst(int home)` hai. Ye ek khali `priority_queue<int, ...>` return karta hai jiska `top()` hamesha `home` ke sabse paas wala order ho. Lambda uska comparator ban sakta hai: uska type `decltype` se do aur lambda ko constructor mein pass karo.

Function ke aas paas ka program likha hua hai. Wo har dukaan ke liye ek queue banata hai aur dono ko saath saath use karta hai.
