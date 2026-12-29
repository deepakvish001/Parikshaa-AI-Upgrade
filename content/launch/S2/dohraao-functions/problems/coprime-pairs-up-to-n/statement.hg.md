**`t` camps me har ek ke liye print karo ki `1 ≤ i < j ≤ n` wale kitne pairs `(i, j)` friendly hain.**

`i` aur `j` **friendly** hain jab 1 se bada koi number dono ko divide na kare, yaani `gcdOf(i, j) = 1`. (2, 3) friendly hai; (4, 6) nahi. (3, 2) wahi pair hai jo (2, 3), aur koi khud se pair nahi banata.

Do functions likho:

- `countCoprime(n)` return karta hai ki 1 se `n` tak kitne numbers par `gcdOf(x, n) = 1`;
- `countPairs(n)` `countCoprime` use karke friendly pairs ki ginti return karta hai.

`n = 1` par jawab 0. Number 1 har doosre number ke saath friendly hai.
