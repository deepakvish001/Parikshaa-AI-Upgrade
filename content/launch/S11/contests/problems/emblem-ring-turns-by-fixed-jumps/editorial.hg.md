## Samasya

**`s` ke multiples wale turns ke hisaab se alag ring colourings gino, modulo 1000000007.**

```text
Input   Output
2       24
6 4 2   6
4 1 2
```

6 tiles aur step 4 me reachable turns 0, 2 aur 4 hain. Wo 64, 4 aur 4 colourings fix karte hain, aur average 24 hai.

## Samasya samjho

- Sirf `gcd(n, s)` ke multiples wale turns hote hain.
- Turn `0` sab fix karta hai; baaki turns cycles ke andar same colour maangte hain.
- `s`, `n` ka multiple ho to har colouring apna alag badge hai.

> **Note:** Fixed colourings ka average classes ki ginti ke barabar hota hai.

## Hal tak pahuncho

### Example 1: chaar tiles ka ring

4 tiles, step 2, 2 colours lo. Turns 0 aur 2 hain. Wo 16 aur 4 colourings fix karte hain, to (16 + 4) / 2 = 10 badges hain.

**Kyun ye example?** Step 1 nahi hai, isliye jawab free rotation wale 6 se bada hai.

### Brute force

Har colouring banao aur turns follow karo. 40 tiles par hi colourings had se zyada ho jaati hain.

### Optimal

`g = gcd(n, s)` aur `L = n/g` lo. Turn number `j` ring ko `g·gcd(j, L)` cycles me todta hai, to wo `k^(g·gcd(j, L))` colourings fix karta hai. `gcd(j, L) = d` wale `j` `φ(L/d)` hain. Divisors par jod lo aur `L` ke inverse se guna karo, jo hota hai kyunki `L` modulus se chhota hai.

## Code likho

Input padho, `distinctBadges` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:emblem-ring-turns-by-fixed-jum-run]]

Time complexity O(t · (√n + d log n)), d is the number of divisors hai aur extra space O(d) hai.

Aam galti: saare `n` rotations le lena, ya `gcd(n, s)` ki jagah `s` use karna.

**Pehle dekho allowed move asal me kaunsa group banata hai, phir Burnside lagao.**
