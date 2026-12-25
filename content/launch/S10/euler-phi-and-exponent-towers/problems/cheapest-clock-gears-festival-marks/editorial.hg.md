## Samasya

**Multipliers ka sabse sasta set khareedo jinke products prime ke modulo me har tyohaar wala mark de dein.**

```text
Input      Output
13 4 2     12
12 3 5 4
10 5 9 3
2 4
```

Gear 5 ka order 4 hai aur gear 4 ka order 6. Unka lcm 12 hai, to dono saath me 12 ke daam me saare 12 marks de dete hain. Isse sasta koi set ye nahi karta.

## Samasya samjho

- Sui sirf guna karti hai, to milne wale marks khareede gear numbers ke saare products hain.
- 1 se p - 1 tak har mark ek primitive root ki power hai, isliye ye marks p - 1 lambai ka ek hi cycle banate hain.
- Agar saare marks 1 hain to jawab 0 hai.

> **Note:** Rassi kheenchne ka kram matter nahi karta, kyunki guna kisi bhi kram me ho sakta hai.

## Hal tak pahuncho

### Example 1: modulo 31 me zaroori lcm 30

p = 31 lo, to p - 1 = 30. Gear 30 ka order 2, gear 5 ka order 3 aur gear 2 ka order 5 hai, daam 4, 6 aur 9. Tyohaar mark 3 ka order 30 hai. Har gear primes 2, 3, 5 me se ek laata hai, to teeno chahiye: 4 + 6 + 9 = 19.

**Kyun ye example?** Koi ek gear kaafi nahi, phir bhi teen chhote orders milkar poora cycle ban jaate hain.

### Brute force

Gears ka har set aazmao aur usse milne wale har mark par chalo. 30000 gears me sets bahut zyada hain, aur ek walk bhi billion marks tak ja sakti hai.

### Optimal

Har mark ko primitive root r ki power likho. Marks ka guna exponents ko modulo p - 1 jodta hai, to milne wala set wo ek hi subgroup hai jiska size L gear orders ka lcm hai. Usme t tabhi hai jab t ka order L ko divide kare. Isliye pehle `need` nikaalo, targets ke orders ka lcm. `need` ki har prime power q^e ke liye gear tabhi kaam ka hai jab q^e uske order ko divide kare, jo ek fast power se check hota hai. Primes zyada se zyada 9 hain, to har mask ka sabse sasta gear rakho aur masks par cover nikaalo. Primitive root khud kabhi nahi chahiye.

## Code likho

Input padho, `cheapestGears` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cheapest-clock-gears-festival-run]]

Time complexity O(sqrt(p) + (n + m) · w · log p + 4^w), w ≤ 9 hai aur extra space O(2^w) hai.

Aam galti: gear ko kisi prime ke liye gin lena jabki uske order me us prime ki sirf chhoti power hai.

**Cycle me generators ka set ek hi number se pehchana jaata hai: unke orders ka lcm.**
