## Samasya

**Zero points wale codes ki do matrices ko sirf poore numbers mein multiply karo, dono correction lists do, aur sums ko wapas codes banao.**

```text
Input               Output
1                   4 4
2 2 2 1 -2 10 3 3   0 -12
3 -1                17 6
0 2                 9 11
4 1
-3 5
5 -2
```

Upar baayein ka seedha 15 corrections ke saath 19 banta hai, aur 19 guna 3/8, zero point 10 ke saath, code 17 hai.

## Samasya samjho

- `row` ko `A` ke row sums chahiye; `col` ko `B` ke column sums, constant hissa aur bias.
- Multiplier ek fraction hai jo do ki power ke upar poore number ki tarah likha hai.
- Floor se pehle aadha jodna theek aadhe ko upar bhejta hai, negative numbers mein bhi.

> **Note:** Asli chips `acc` ko 32 bits mein rakhti hain. Uske baad ke step ko 64 chahiye, aur bahut se pehle versions wahin tootte hain.

## Hal tak pahuncho

### Example 1: ek chhoti si jagah

A = (2, 3), B = (4, 1), za = 1, zb = 2, bias 0. Seedha: 8 + 3 = 11. Row wala hissa: -2 * 5 = -10. Column wala hissa: -1 * 5 + 2 * 1 * 2 = -1. Milkar 0. Seedhe tareeke se: 1 * 2 + 2 * (-1) = 0.

**Kyun ye example?** Dono tareeke haath se karne layak chhote hain, aur ek hi number par milte hain.

### Brute force

Teen loops ke andar dono zero points ghatao. 1500 by 50 by 1500 codes par ye Python ke 100 million se zyada steps hain, bahut dheema.

### Optimal

Sabse pehle dono arrays ko 64 bits mein badlo. Ek matrix product seedhe sums deta hai. Row sums ko column ki tarah aur column list ko row ki tarah lo, taaki broadcasting har ek ko apni taraf jode. Phir multiply karo, aadha jodo, right shift karo, `zo` jodo aur bilkul ant mein clip karo.

## Code likho

Input padho, `whole_product` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * k * m) hai aur extra space O(n * m) hai.

Aam galti: NumPy ko `int8` arrays seedhe multiply karne dena. Jawab ka type bhi `int8` hota hai, isliye bade sums chupchaap ghoom jaate hain.

**Do chhote sums poore product ko theek kar dete hain.**
