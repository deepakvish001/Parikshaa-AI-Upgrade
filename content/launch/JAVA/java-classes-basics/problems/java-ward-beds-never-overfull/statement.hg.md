Ek hospital mein do wards hain. Har ward mein beds ki ginti fixed hai. Patients groups mein aate aur jaate hain, aur register mein beds in use kabhi `0` se kam ya total beds se zyada nahi dikhne chahiye.

**Class `Ward` likho**, private fields ke saath, aur ye members:

- `Ward(int beds)`: `beds` beds wala ward, sab khaali.
- `boolean admit(int k)`: `k` patients ko beds deta hai aur `true` return karta hai.
- `boolean discharge(int k)`: `k` beds khaali karta hai aur `true` return karta hai.
- `int used()`: kitne beds in use hain.

Request refuse hoti hai (`false` return karo, kuch mat badlo) agar `k` `0` ya negative hai, agar `admit` ko khaali beds se zyada chahiye, ya `discharge` wahan maujood patients se zyada maange. Group kabhi toda nahi jaata.

`main` likha hua hai. Wo dono wards banata hai, requests chalata hai aur jawab print karta hai.
