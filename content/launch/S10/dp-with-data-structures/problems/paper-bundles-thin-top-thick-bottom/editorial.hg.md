## Samasya

**Do ya zyada sheets ke aise bundles me line kaatne ke tarike gino jinme pehli sheet sabse patli aur aakhri sabse moti ho.**

```text
Input         Output
6             4
1 3 2 4 2 5
```

Cuts sirf sheets 2 aur 4 ke baad ho sakte hain, aur unka har choice chalta hai, to 4.

## Samasya samjho

- Pehli aur aakhri sheet ke barabar thickness allowed hai.
- Ek sheet ka bundle accept nahi hota.
- Jawab 0 ho sakta hai.

> **Note:** Dono shartein bundle ke alag sire ki hain aur do alag stacks se sambhalti hain.

## Hal tak pahuncho

### Example 1: beech me ek deewar

1 2 9 3 4 5 lo. 5 par khatam bundle 9 se pehle shuru nahi ho sakta, kyunki 9, 5 se moti hai. To wo 3 ya 4 se shuru hota hai.

**Kyun ye example?** Isse dikhta hai ki maximum wala rule sirf purane starts kaat-ta hai.

### Brute force

ways[i] har start try karta hai aur minimum-maximum rakhta hai. 10^5 sheets par ye 5 billion steps hai.

### Optimal

Start s end i ke liye valid hai jab t[s], s..i me sabse patli ho aur s ke baad i tak koi sheet t[i] se moti na ho. Pehli shart theek increasing stack wali sheets par sahi hai. Doosri ka matlab s, t[i] se moti aakhri sheet ke baad ho, jo decreasing stack deta hai. Pehle stack par ways[s - 1] ka running sum rakho, deewar search karo, aur do prefix sums ghatao. Nayi sheet ginne ke baad judti hai, to ek sheet ke bundle aate hi nahi.

## Code likho

Input padho, `countBindings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:paper-bundles-thin-top-thick-b-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: kisi stack par galat strictness lagana, jisse barabar sheets bigad jaati hain.

**Ek shart stack me rahe aur doosri us stack par ek cut ban jaye.**
