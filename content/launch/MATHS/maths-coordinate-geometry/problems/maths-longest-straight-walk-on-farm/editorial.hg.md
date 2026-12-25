## Samasya

**Ek hi taraf jaane wale steps ka sabse lamba run dhoondo, aur uska smallest step print karo.**

```text
Input   Output
6       3 2 1
0 0
2 1
6 3
8 4
8 7
6 6
```

Moves (2,1), (4,2), (2,1), (0,3) aur (-2,-1) hain. Pehle teen (2,1) me reduce hote hain, to jawab 3 steps aur step (2,1) hai.

## Samasya samjho

- Step do padosi khoonton ka farak hai.
- Sign zaroori hai: (2,1) aur (-2,-1) ulti taraf hain.
- Jawab kam se kam 1 hai, kyunki kam se kam ek step hota hai.

> **Note:** Decimal me likha slope do alag lines ko round karke ek number bana sakta hai. Integers ka reduced pair aisa kabhi nahi karta.

## Hal tak pahuncho

### Example 1: ek mod aur ek lamba stretch

Khoonte (0,0), (1,3), (3,9), (3,8) lo. Moves (1,3), (2,6) aur (0,-1) hain. Unke gcd 1, 2 aur 1 hain, to reduced pairs (1,3), (1,3) aur (0,-1) hain. Pehle pair ka run 2 banta hai aur phir 1 ho jaata hai. Jawab 2 1 3 hai.

**Kyun ye example?** Doosra move pehle se lamba hai par usi taraf jaata hai, jo sirf reduced pair se dikhta hai.

### Brute force

Har step se aage chalo jab tak agla step parallel ho aur ulta na ho. 30000 khoonton ki seedhi chaal me karib 450 million checks lagte hain.

### Optimal

Har step ko gcd se reduce karo. Ek direction ka gcd 1 aur same signs wala integer pair ek hi hota hai: agar `(a, b)` aur `(c, d)` ek ray par aise do pairs hain, to `a·d = b·c`, aur `a` aur `b` me koi common factor nahi, isliye `a`, `c` ko divide karta hai aur `c`, `a` ko. To barabar directions barabar pairs dete hain. Abhi ka run aur best run rakho, aur best tabhi badlo jab naya strictly lamba ho.

## Code likho

Input padho, `longestStraight` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-longest-straight-walk-on-run]]

Time complexity O(n log C) hai aur extra space O(1) extra hai.

Aam galti: `|dx|` aur `|dy|` lena ya sign hata dena, jisse ulta mudna seedha lagta hai.

**Direction integers ka wo pair hai jiska gcd 1 hai.**
