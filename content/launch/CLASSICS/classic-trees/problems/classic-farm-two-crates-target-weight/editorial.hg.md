## Samasya

**Do alag crates dhoondo jinka weight k ho, aur pehla crate sabse halka ho.**

```text
Input    Output
6 18     6 12
8 2 3
4 4 5
12 0 6
2 0 0
6 0 0
15 0 0
```

Kram me weights 2, 4, 6, 8, 12, 15 hain. Sum pehle 2 + 15 = 17 (kam), phir 4 + 15 = 19 (zyada), phir 4 + 12 = 16, aur aakhir me 6 + 12 = 18.

## Samasya samjho

- Ek crate do baar nahi gina ja sakta, chahe k uska double ho.
- Jawab halka pehle print hota hai, aur `0 0` matlab koi jodi nahi.
- Tree ek lambi line ho sakta hai, isliye deep recursion se bacho.

> **Note:** Bahar se andar aate hue milne wali pehli jodi me sabse halka crate hota hai, to tie ka niyam bina extra kaam ke poora hota hai.

## Hal tak pahuncho

### Example 1: dono taraf se chalna

Weights kram me 1, 3, 5, 9, 11 hain aur k 14 hai. 1 + 11 = 12 kam hai, to 1 hatao. 3 + 11 = 14 jawab hai. k 12 hota to 1 + 11 turant mil jaata. k 8 hota to 11, phir 9 hatate aur 3 + 5 par pahunchte.

**Kyun ye example?** Isse dikhta hai ki har step theek ek aisa weight hatata hai jo kisi jodi me ho hi nahi sakta.

### Brute force

Saare weights ki list banao aur har jodi try karo. 30000 crates me karib 450 million jodiyan hoti hain.

### Optimal

Sorted list me sabse chhota aur sabse bada pakdo. Sum kam ho to sabse chhote ka koi saathi nahi, use hatao. Zyada ho to sabse bada hatao. Tree pehle se sorted kram deta hai. Agle chhote node tak ka raasta rakhne wala stack ek iterator hai, aur uska ulta stack agla bada node deta hai. Jab dono ek node par aayein to ruk jao. Har node har stack me zyada se zyada ek baar push aur pop hota hai, aur stack me sirf ek raasta rehta hai, to memory O(h) hai.

## Code likho

Input padho, `twoCrates` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-farm-two-crates-target-run]]

Time complexity O(n) hai aur extra space O(h), h is the height of the tree hai.

Aam galti: dono iterators ko ek node par milne dena, jisse wo crate do baar use ho jaata hai.

**Search tree ko sorted array ki tarah dono siron se chala ja sakta hai.**
