Nagpur ke summer cricket camp me `n` players 1 se `n` tak number wali jerseys pehente hain. Catching drill ke liye Coach Farida do alag players ko saath rakhti hain. Unhe **friendly pair** pasand hai: do jersey numbers `i` aur `j` aise ki 1 se bada koi bhi number dono ko divide na kare. Doosre shabdon me, `gcdOf(i, j) = 1`.

Pair (2, 3) friendly hai. Pair (4, 6) nahi, kyunki 2 dono ko divide karta hai. Pair (3, 2) wahi pair hai jo (2, 3), aur koi player khud ke saath pair nahi ban sakta.

Tumhe `t` camps milte hain. **Har camp ke liye print karo ki `1 ≤ i < j ≤ n` wale kitne pairs `(i, j)` friendly hain.**

Do functions likho:

- `countCoprime(n)` lautata hai ki 1 se `n` tak kitne numbers ke liye `gcdOf(x, n) = 1`;
- `countPairs(n)` friendly pairs ki ginti lautata hai, aur ye `countCoprime` ka use kare.

`n = 1` par sirf ek player hai, isliye koi pair nahi aur jawab 0 hai. Number 1 har doosre number ke saath friendly hai.
