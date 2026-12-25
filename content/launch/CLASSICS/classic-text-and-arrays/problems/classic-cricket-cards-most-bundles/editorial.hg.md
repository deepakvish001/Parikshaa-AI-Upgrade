## Samasya

**Cards ki line ko sabse zyada bundles me kaato taaki har bundle sort karne se poori line sort ho jaaye.**

```text
Input         Output
6             4
2 1 2 4 3 5
```

`2 1 2 4 3 5` me doosre, teesre aur paanchve card ke baad cut allowed hai, to 4 bundles bante hain.

## Samasya samjho

- Bundle padosi cards ka group hai.
- Cards doosre bundle me nahi jaate.
- Barabar values alag bundles me ho sakti hain.

> **Note:** Har allowed cut alag se jaancha ja sakta hai, aur saare allowed cuts ek saath lag sakte hain.

## Hal tak pahuncho

### Example 1: paanch cards jisme ek repeat hai

`3 3 2 5 4` lo. Pehle card ke baad left ka maximum 3 aur right ka minimum 2 hai, to cut nahi. Teesre card ke baad maximum 3 hai aur `5 4` ka minimum 4, to cut. Paanchve card ke baad end hai. Jawab 2 hai.

**Kyun ye example?** Isse dikhta hai ki door daayin taraf ka chhota card cut rok sakta hai.

### Brute force

Cuts ka har set try karo, har bundle sort karo aur milao. 2 ki power n minus 1 sets hote hain, jo 100000 cards ke liye naamumkin hai.

### Optimal

Cut ke baad left ke bundles me sabse chhote cards hone chahiye. Ye tabhi sach hai jab left ka sabse bada card right ke sabse chhote card se bada na ho. Peeche se har suffix ka sabse chhota card nikaalo, phir aage chalte hue sabse bada card rakho. Har paas hone wali jagah aur end gino. Ye O(n) leta hai.

## Code likho

Input padho, `mostBundles` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-cricket-cards-most-bun-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: strict comparison lagana, jisse barabar run counts kabhi alag nahi hote.

**Prefix maximum aur suffix minimum har cut ka faisla karte hain.**
