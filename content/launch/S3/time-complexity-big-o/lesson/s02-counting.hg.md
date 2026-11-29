Ek chhote kaam se shuru karo: array ke n numbers jodo. Kaam ginne ke liye **line by line** chalo. Har line ke liye 2 sawaal poochho: ek baar me kitna kharch, aur kitni baar chalti hai?

```
sum = 0
i = 0
while i < n:
    sum = sum + a[i]
    i = i + 1
```

| Line | Ek baar ka kharch | Kitni baar | Kul |
|---|---|---|---|
| `sum = 0` | 1 | 1 baar | 1 |
| `i = 0` | 1 | 1 baar | 1 |
| check `i < n` | 1 | n + 1 baar | n + 1 |
| `sum = sum + a[i]` | 1 | n baar | n |
| `i = i + 1` | 1 | n baar | n |

Aakhri column jodo: **3n + 3 operations**. Dhyan do, check n + 1 baar chalta hai, n baar nahi: aakhri check wahi hai jo fail hota hai aur loop rokta hai.

Ab dekho humne kya maan liya. Humne kaha ek jod ka kharch 1 aur ek tulna ka kharch 1. Asli CPU unme se 2 ek saath kar sakta hai, ya compiler ek hata sakta hai. Koi aur `sum = sum + a[i]` ko 3 operations (read, add, write) gin kar 5n + 3 paa sakta hai. To **exact** number ka zyada matlab nahi.

Jo nahi badalta, chahe jaise gino, wo hai **shape**: n double karo to kaam double. Ginti n ki tarah badhti hai. Yahi ek baat hum rakhte hain, aur Big-O use likhne ka tareeka hai.

> **Note:** "1 operation" matlab koi bhi step jiska kharch n par nirbhar nahi: assignment, jod, tulna, `a[i]` padhna, aisa function bulana jo fixed kaam karta hai. Jo line kuch aisa bulaye jo khud n par loop chalata hai, wo 1 operation **nahi** hai. Neeche "C++ aur Java" section aam jaal dikhata hai.

**Hal kiya udaharan 1 (C++ aur Java).** Neeche ka program theek yahi loop chalata hai, ek counter `ops` ke saath jo table ke har operation par 1 badhta hai. n = 10, 100, 1000 aur 10^6 ke liye ye ginti ko formula 3n + 3 ke saath chhapta hai. Har baar dono milte hain.
