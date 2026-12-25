## Samasya

**Refuges aise chuno ki unka kharcha plus chalne ke charges sabse kam ho.**

```text
Input              Output
6                  32
1 2 2 1 5
3 1 2 2 1 4
20 9 15 15 12 30
```

2 aur 5 ke refuges 21 ke hain. Chaar crews ek-ek tunnel chalti hain aur 11 jodti hain. Bill 32 hai.

## Samasya samjho

- Charge doori ke square ke saath badhta hai.
- Crew upar, neeche, ya parent se hokar doosri branch me ja sakti hai.
- Kam se kam ek refuge chahiye.

> **Note:** Har refuge zyada se zyada 10^4 ka hai, par mine 50000 chambers ki ek lambi line ho sakti hai.

## Hal tak pahuncho

### Example 1: ek line jiska sira sasta hai

4 chambers ki line lo, har crew 1 ki, aur costs 3, 9, 9, 9. Chamber 1 me ek refuge se 3 + 1 + 4 + 9 = 17 aata hai. Chamber 4 me doosra refuge 9 ka hai aur 9 + 3 = 12 bachata hai, kyonki chamber 3 ab ek hi tunnel chalta hai. Bill 14 ho jaata hai.

**Kyun ye example?** Naya refuge apne paas ke har chamber ki madad karta hai, sirf ek ki nahi.

### Brute force

Har chamber ke liye har refuge try karo. 50000 chambers me ye 2.5 · 10^9 pairs hain.

### Optimal

Maano ek crew `d` tunnels chalti hai. Raaste ka har chamber usi refuge tak jaata hai. Beech me naya refuge kholo: raaste ka door wala aadha hissa kul karib `d³ / 4` bachata hai, odd `d` ke liye theek `d(d+1)² / 4`. Refuge zyada se zyada 10^4 ka hai, to `d ≤ 33`. Har chamber aur `k` ke liye do bill rakho: refuge `k` tunnels door uske hisse ke bahar hai, ya andar. Child do numbers me se chhota deta hai: wahi refuge doori `k + 1` par, ya apna best plan. Agar refuge kisi ek child ke hisse me hai, to wo child `k - 1` leta hai.

## Code likho

Input padho, `safestPlan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mine-refuge-smoke-walk-run]]

Time complexity O(n · ∛C), C is the largest cost hai aur extra space O(n · ∛C) hai.

Aam galti: ye bhoolna ki ek child ke hisse wale refuge ko baaki children bhi use kar sakte hain.

**Jab lambe raaste par sab dete hain, to best plan me lamba raasta hota hi nahi.**
