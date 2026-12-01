**Kadam 2** hai plan banana. Chaalaak idea pehle mat dhoondo. 4 chaalon me ustak pahuncho.

1. **Haath se chhote examples.** a = 3, 8, 5, 2 lo. Pairs hain (3, 8) odd, (3, 5) even, (3, 2) odd, (8, 5) odd, (8, 2) even aur (5, 2) odd. Jawab 2 hai.
2. **Edge cases.** n = 1 par 0 pairs. Agar saare numbers barabar hain, to har pair ginta hai. Kya -3 odd hai? Haan. Ise abhi likh lo: kadam 4 me ye kaam aata hai.
3. **Pehle brute force.** i < j par 2 loops, har sum ki jaanch: O(n²). n = 2 · 10^5 ke liye bahut dheema, par sahi likhna aasaan, aur isi se aap tez version test karoge.
4. **Observations.** Haath wale example me even pairs the (3, 5), odd + odd, aur (8, 2), even + even. Odd + even hamesha odd hota hai. To sirf parity matter karti hai. E even aur O odd numbers ho to jawab E(E - 1)/2 + O(O - 1)/2 hai. Example par E = 2 aur O = 2, to 1 + 1 = 2. Milta hai, aur ye O(n) hai.

Sawaal jo aksar observation tak le jaate hain:

- Jawab asal me kis cheez par tika hai?
- Brute force baar-baar kya nikaalta hai? Kya koi variable use rakh sakta hai?
- Kya sorting, ginti, chalta total ya chalta minimum madad karega?

> **Note:** Agar behtar idea na aaye aur limits izaazat dein, to brute force submit karo. Fit hone wala dheema jawab tez galat jawab se behtar hai.
