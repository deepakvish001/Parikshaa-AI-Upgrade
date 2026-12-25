## Samasya

**Har raat zyada se zyada listed pumps chuno jinme har do kam se kam d metre door hon.**

```text
Input           Output
6 2             3
1 2 2           1
2 3 2
3 4 2
4 5 2
3 6 1
5 4 1 2 4 5 6
5 9 1 2 4 5 6
```

Raat 1 me pumps 1, 5 aur 6 aapas me 5 ya zyada door hain. Pumps 2 aur 4, 6 ya 5 ke bahut paas hain, to chautha pump nahi aata. Raat 2 me koi jodi 9 door nahi.

## Samasya samjho

- `d` har raat badalta hai.
- Doori tracks ke raaste se naapi jaati hai, aur unlisted junctions sirf length jodte hain.
- Theek `d` door wali jodi chal sakti hai.

> **Note:** Pumps ko kisi seedhe order me lene se ek bura pump do achhe pumps ko rok sakta hai.

## Hal tak pahuncho

### Example 1: ek meeting point par do branches

Junction 1 par 3, 4, 8 aur 8 length ki branches hain, har ek ke end par pump, aur `d` 10 hai. Do lambi branches saath aa jaati hain (16). Chhoti wali aapas me takrati hain (7). Chhoti me se door wala, 4 par, rakho: wo lambi wale se abhi bhi 12 door hai, to teen pumps chalte hain.

**Kyun ye example?** Meeting point se door wala pump zyada jagah chhodta hai, isliye wahi rakhne layak hai.

### Brute force

Listed pumps ka har set try karo. 30000 pumps par ye namumkin hai.

### Optimal

Tree ko root karo. Subtree bahar walon ke liye sirf apne top ke sabse paas chune pump se matter karta hai, aur top se door pump kabhi bura nahi hota. Isliye neeche se greedy sahi hai: har pump lo, aur jab do chune pumps ek node par aisi dooriyon se milein jinka sum `d` se kam ho, to paas wala hatao. Har node ek number rakhta hai: bache hue pumps me sabse chhoti doori. Nayi branch ki value `r` sirf usi sabse chhoti se takra sakti hai, kyunki `r` uske saath theek hai to sabke saath theek hai. Takrav par ek ghatao aur dono me badi rakho; warna chhoti. Ye listed junctions aur lowest common ancestors ke chhote tree par chalao, edges par path length jodkar.

## Code likho

Input padho, `mostSpread` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:most-pumps-running-far-apart-run]]

Time complexity O((n + Σk) log n) hai aur extra space O(n log n) hai.

Aam galti: takrav ke baad chhoti doori rakhna, jaise paas wala pump bach gaya ho.

**Tree par greedy me wo chunaav rakho jo parent tak sabse kam pahunchta hai.**
