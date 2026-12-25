## Samasya

**Barabar phoolon ke har block ko uski limit me lao, sabse kam total kharche me.**

```text
Input                                                 Output
aabacc                                                14
2 0 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0
5 2 9 4 7 3
```

`b` ko nikalna hi hai. Uske dono taraf milkar teen `a` ban jaate hain, aur ek extra `a` 2 rupaye me nikalta hai. Ek `c` 3 rupaye me nikalta hai.

## Samasya samjho

- Block wo barabar letters hain jo ek doosre ko chhoote hain.
- Limit `0` us kism ka har phool nikaal deti hai.
- Ek phool nikaalne se do blocks jud kar ek ho sakte hain.

> **Note:** Jo nikalna zaroori hai wo pehle karo. Uske baad hi blocks asli blocks hote hain.

## Hal tak pahuncho

### Example 1: ek phool jo pul ban jaata hai

`ddxdd` lo jahan `d` ki limit 3 aur `x` ki limit 0 hai, kharche 8, 2, 1, 6, 9 hain. `x` 1 rupaye me nikalta hai. Ab `dddd` chaar ka ek block hai, ek zyada. Uske kharche 8, 2, 6, 9 hain, to 2 wala phool nikalta hai. Total 3 hai.

**Kyun ye example?** Dono taraf ko jode bina 2 length ke dono hisse theek lagte, aur jawab galat 1 aata.

### Brute force

Rakhne wale phoolon ke saare set aazmao aur har ek check karo. 100000 phoolon par set bahut zyada ho jaate hain.

### Optimal

Positive limit wali kism ka poora block nikaalne se kabhi fayda nahi: paise lagte hain aur doosri kism ke do blocks jud sakte hain. Isliye sirf zero limit wale phool poore nikalte hain. Uske baad har block alag hai, aur use `length - limit` phool khone hain. Sabse saste khona saaf taur par best hai, to block ke kharche sort karke sabse chhote jodo. Total 32 bits se bada ho sakta hai.

## Code likho

Input padho, `trimCost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:garland-blocks-cheapest-flower-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: zero limit wale phool hatne se pehle, asli string me hi blocks dhoondhna.

**Pehle jo majboori hai use karo, phir har block ko akela dekho.**
