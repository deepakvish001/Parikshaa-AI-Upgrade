## Samasya

**N ke prime factors ke wo orders gino jinke partial products kisi cracked size par na jaayein.**

```text
Input   Output
12 2    2
4 5
```

12, 2 guna 2 guna 3 hai, teen orders. Order 2, 2, 3 size 4 par pahunchta hai, jo cracked hai, to do bache. Size 5, 12 ko divide nahi karta.

## Samasya samjho

- Raaste ka har size N ko divide karta hai.
- Raasta prime factors (repeats ke saath) ka ek order hai.
- Start 1 aur end N bhi cracked ho sakte hain.

> **Note:** 10^18 tak ke number ke lagbhag 100000 se zyada divisors nahi hote, to un par table chhoti hai.

## Hal tak pahuncho

### Example 1: do primes, do-do baar

N = 36 aur cracked size 6 lo. 1 ka 1 tareeka, 2 aur 3 ka 1, 4 ka 1, 9 ka 1, 6 ka 0. Phir 12 ko 4 aur 6 se milta hai: 1. 18 ko 9 aur 6 se: 1. 36 ko 18 aur 12 se: 2.

**Kyun ye example?** Beech ka ek crack chhe me se chaar orders hata deta hai.

### Brute force

Divisors nikaalne ke liye N ke square root tak har number try karo. Bade N par ye 10^9 steps hai.

### Optimal

N ko Miller-Rabin aur Pollard rho se factorise karo, lagbhag N^(1/4) steps. Divisor ko uske exponents se likho aur unhe mixed-radix number ke digits maano. Tab ek prime kam wale har divisor ka index chhota hota hai, to index order me ek pass table bhar deta hai: divisor ke tareeke uske har prime se divide karke mile divisor ke tareekon ka sum hain. Cracked divisor ko 0 milta hai. Cracked size mark karne ke liye check karo ki wo N ko divide karta hai aur uska index nikaalo.

## Code likho

Input padho, `countGrowths` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mosaic-growth-orders-avoiding-run]]

Time complexity O(N^(1/4) + d·w + b·w), d divisors, w different primes hai aur extra space O(d) hai.

Aam galti: saare orders me se har cracked size se guzarne wale ghataana. Do cracked sizes se guzarne wala order do baar ghat jaata hai.

**Pehle factorise karo, phir ye ek chhoti grid par path count hai.**
