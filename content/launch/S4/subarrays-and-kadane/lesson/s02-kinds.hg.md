3 shabd ek jaise lagte hain, par unka matlab alag hai. 4 coaches wali ek train lo, is kram me: A, B, C, D.

- **Subarray** lagaataar coaches ka ek block hai, jaise B, C ya A, B, C. Ye 2 cuts se milta hai. Beech me gap allowed nahi.
- **Subsequence** koi bhi coaches chunta hai par unka kram rakhta hai, jaise A, C, D. Gap chalega. C, A allowed nahi, kyunki kram badal gaya.
- **Subset** bas coaches ka ek group hai. Kram se fark nahi padta, to {A, C} aur {C, A} ek hi subset hain.

`n` elements ke array ke liye ginti ye hai, khaali choice ke bina:

| kind | kaise chunte ho | count | n = 4 | n = 20 |
|---|---|---|---|---|
| subarray | ek start l aur ek end r, jahan l ≤ r | n(n+1)/2 | 10 | 210 |
| subsequence | har element andar ya bahar, kram wahi | 2^n − 1 | 15 | 1048575 |
| subset | har element andar ya bahar | 2^n − 1 | 15 | 1048575 |

n(n+1)/2 kyun? Length 1 ke `n` blocks hain, length 2 ke `n − 1` blocks, aur aise hi neeche tak, length `n` ka 1 block. To ginti n + (n − 1) + ... + 1 hai.

2^n − 1 kyun? Har element liya jaata hai ya nahi: 2 choices, `n` baar. Phir 1 khaali choice hata do.

Ginti same hai, par problems inhe alag tarah use karte hain. "Longest increasing subsequence" kram ki parwaah karta hai. "Total weight W wale items chuno" nahi karta.

Best-sum subsequence aasan hai: har positive number le lo. Best-sum **subarray** asli paheli hai, kyunki block poora jud kar rehna chahiye.

> **Note:** Sawaal shabd-shabd padho. "Subarray" ya "contiguous" ka matlab block hai. Agar gap allowed hai, to Kadane galat tool hai.
