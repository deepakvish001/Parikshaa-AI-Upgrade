## Samasya

**Kul gire hue cup aur kul miss hue cup batao.**

```text
Input      Output
4 10 4     9 2
8 0 5 12
3 9 0 4
```

Urn 4 cup se shuru hota hai. Pehli baar daalne par 12 hote hain, to 2 girte hain. Phir rounds chalte hain aur totals 9 aur 2 bante hain.

## Samasya samjho

- Har round me daalna maangne se pehle hota hai.
- Miss hua cup dobara nahi maanga jaata.
- Totals karib `3·10^13` tak ja sakte hain.

> **Note:** Har step ke baad urn ka level 0 aur `c` ke beech rehta hai.

## Hal tak pahuncho

### Example 1: barabar size ka daalna aur maangna

`c` = 5 lo aur andar 5 cup. Cook 4 daalta hai, to 4 gir jaate hain aur 5 rehte hain. Students 4 maangte hain, to 1 bachta hai. Kuch miss nahi hota, jabki daalna aur maangna barabar hain.

**Kyun ye example?** Isse dikhta hai ki net badlaav zero hone par bhi 4 cup girte hain.

### Brute force

Story me jo likha hai wahi karo, ek round ke baad doosra. Ye pehle se hi kaafi tez hai.

### Optimal

`level` rakho. Daala hua jodo; `c` se upar jaye to extra ko spilled total me jodo aur level `c` kar do. Maanga hua ghatao; 0 se neeche jaye to kami ko missed total me jodo aur level 0 kar do.

## Code likho

Input padho, `urnReport` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:canteen-tea-urn-spill-shortage-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: daalne aur maangne ko ek number me jod dena, ya totals 32-bit integers me rakhna.

**Kaam usi order me karo jo story batati hai.**
