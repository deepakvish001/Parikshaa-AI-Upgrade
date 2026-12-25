## Samasya

**Barabar dots aur dashes wale loops gino, ghumaav tak, jinke har gol tukde ka farak h tak ho.**

```text
Input   Output
4 1     1
```

h = 1 me do same symbols paas nahi aa sakte, to sirf alternate wala loop bachta hai.

## Samasya samjho

- Loop balanced hai, isliye end paar karne wala tukda bhi do chalte sums ka difference hai.
- Shaant ka matlab: sabse bade aur chhote chalte sum ka farak `h` tak. Ghumane se ye nahi badalta.
- Vishham lambai me koi balanced loop nahi.

> **Note:** Kuch loops chhote block ka dohraav hote hain aur unke ghumaav n se kam hote hain.

## Hal tak pahuncho

### Example 1: do lambai ke blocks

n = 2 aur h = 1 lo. +- aur -+ dono shaant hain aur ek doosre ke ghumaav hain, to 1 pattern hai. Block lambai 2 se (3·A(3) - 2·A(2)) = 3·2 - 2·2 = 2 milta hai, aur n se bhaag dene par 1.

**Kyun ye example?** Isse sabse chhote loop par dono strip sizes ka kaam dikhta hai.

### Brute force

Saari 2^n strings try karke ghumaav milao. n das lakh ho to namumkin.

### Optimal

Burnside se, n ghumaavon par na badalne wali strings ka average lo. Aisi string, n ko divide karne wali L lambai ke block ka dohraav hai, aur har L ke φ(n/L) ghumaav hain. Poori string tabhi balanced hai jab block ho, aur tab dono ki range ek hai. Range r wala closed walk strip 0..h me h+1-r shuruaati heights se fit hota hai, aur 0..h-1 me h-r se. To dono strips ka difference, range h tak wale har block ko theek ek baar ginta hai. Top t wali strip me -1 aur t+1 par reflect karne se s se s tak ke paths Σ C(L, L/2 + m(t+2)) - C(L, L/2 + s+1 + m(t+2)) hain. Sab s par jodne se (t+2)·A - 2^L milta hai. Difference me 2^L kat jaata hai. j wale loop har divisor ke liye L steps tak hi hain.

## Code likho

Input padho, `countPatterns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:calm-beacon-loop-patterns-run]]

Time complexity O(n + σ(n)) hai aur extra space O(n) hai.

Aam galti: shaant strings ki ginti ko seedha n se bhaag dena. Dohraav wale blocks ke ghumaav kam hote hain.

**Range h tak, saari shuruaaton par ginne ke liye, ek strip me se usse chhoti strip ghatao.**
