## Samasya

**Kam se kam k boxes ke andar wali jagah ka volume nikaalo.**

```text
Input         Output
3 2           7
0 0 0 2 2 2
1 0 0 3 2 3
1 1 1 4 3 4
```

z ke saath kaatne par chaar slabs milte hain jinka gaadha area 2, 3, 2 aur 0 hai, har ek ki motai 1, to volume 7.

## Samasya samjho

- Boxes thos hain aur axes ke saath hain.
- Sirf chhoone se volume nahi banta.
- Kai baar dhaki jagah bhi ek hi baar gini jaati hai.

> **Note:** Sabse bada volume 10^18 hai. Wo 64 bits me aata hai; JavaScript me jod ke liye `BigInt` chahiye.

## Hal tak pahuncho

### Example 1: haze ke do chaukor

Height 1 wale boxes socho: ek x aur y me 0 se 3 dhakta hai, doosra 2 se 5. k = 2 par sirf 2 se 3 wala chaukor gina jaata hai, to volume 1. k = 1 par 9 + 9 - 1 = 17.

**Kyun ye example?** k = 1 par overlap ek baar gina jaata hai, aur k = 2 par wahi poora jawab hai.

### Brute force

Saari sides par kaat kar blocks banao aur har block ko har box se jaancho. 100 boxes par karib 8 million blocks aur 800 million tests hote hain.

### Optimal

Do paas wali z sides ke beech kuch nahi badalta, to volume = area guna motai. Slab ke andar do paas wali x sides ke beech sirf y par intervals bachte hain. Unke ends shuru me ek baar sort hote hain. Khule boxes ke counter ke saath un par chalo, aur agar counter kam se kam k ho to har end se pehle ka gap jodo. Kul n^3 steps.

## Code likho

Input padho, `thickVolume` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-haze-thick-enough-volume-run]]

Time complexity O(n^3) hai aur extra space O(n) hai.

Aam galti: pehle se aakhri gaadhe point tak ki poori lambai le lena, ya area 32 bits me rakhna.

**Wahan kaato jahan kuch badalta hai; cuts ke beech ek dimension gayab ho jaata hai.**
