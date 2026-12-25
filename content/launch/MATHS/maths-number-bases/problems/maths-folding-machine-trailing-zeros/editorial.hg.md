## Samasya

**Base `b` me likhe product ke ant ke zeros gino.**

```text
Input    Output
3 10     1
10 3 7
```

Base 10 `2 × 5` hai. 10, 3 aur 7 me prime 2 ek baar aur prime 5 ek baar aata hai. To ek `2 × 5` ban sakta hai, aur ek zero hai.

## Samasya samjho

- `a[i]` stage `i` ka factor hai.
- `b` counter ka base hai.
- Ant me ek zero ka matlab number me ek aur factor `b` hai.

> **Note:** Product me 900000 decimal digits tak ho sakte hain, to koi aam number type use nahi rakh sakta.

## Hal tak pahuncho

### Example 1: base 18, jahan ek prime do baar aata hai

`b = 18` lo, jo `2 × 3 × 3` hai, aur stages 6, 4, 9. Prime 2, 1 + 2 + 0 = 3 baar aata hai. Prime 3, 1 + 0 + 2 = 3 baar. Prime 2 se 3 zeros ban sakte hain, aur prime 3 se `3 // 2 = 1`. Jawab 1 hai.

**Kyun ye example?** Dono primes ka total barabar hai, phir bhi 3 hi rokta hai, kyunki har `b` ko uski do copy chahiye.

### Brute force

Big integers se saare numbers guna karo aur jab tak `b` baante tab tak baanto. Ye sahi hai, par product bahut bada ho jaata hai.

### Optimal

Number base `b` me `z` zeros par theek tab khatam hota hai jab `b` ka `z` baar guna use baante. `b` ko primes aur unki powers me likho. Tab iska matlab hai: har prime `p` jiski power `e` hai, number me `p` kam se kam `z * e` baar ho. Product me `p` ki ginti factors ki gintiyon ka jod hai. To prime `p` se `total // e` zeros mil sakte hain, aur jawab inme sabse chhota hai. `b` ke square root tak trial division primes dhoondta hai, karib 31623 steps, aur `b` me zyada se zyada 9 alag primes hain.

## Code likho

Input padho, `endingZeros` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-folding-machine-trailing-run]]

Time complexity O(√b + n · (k + log a)), k is the number of different primes of b hai aur extra space O(n) hai.

Aam galti: har factor ke zeros alag ginna. Ek stage ka 2 aur doosre ka 5 bhi zero banate hain.

**Base b me ant ke zeros b ka sabse kam milne wala prime tay karta hai, uski power ke hisaab se.**
