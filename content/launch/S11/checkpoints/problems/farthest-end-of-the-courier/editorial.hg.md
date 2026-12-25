## Samasya

**Har letter se ek move chuno taaki courier shuruaat se jitna ho sake door pahunche.**

```text
Input             Output
2                 20
2 3 0 -1 1
3 1 2 -2 0 0 -1
```

Pehla letter `(3, 0)` deta hai aur doosra `(1, 2)`. Ant `(4, 2)` hai, squared distance 20.

## Samasya samjho

- Har letter se theek ek move lena hai, chahe har move courier ko wapas laaye.
- Ant chune hue moves ka sum hai.
- Jawab ek squared whole number hai aur use 64 bits chahiye.

> **Note:** Kisi set ka sabse door wala point hamesha uske convex hull ka corner hota hai, to saare sums ke set ke corners hi kaam ke hain.

## Hal tak pahuncho

### Example 1: do moves wale do letters

Moves `(1, 0)` ya `(-1, 0)` lo, phir `(0, 2)` ya `(0, -1)`. Chaar ant `(1, 2)`, `(1, -1)`, `(-1, 2)` aur `(-1, -1)` hain. Sabse badi squared distance 5 hai.

**Kyun ye example?** Har letter ki choice sirf us direction par tiki hai jisme hum dekh rahe hain, doosre letters par nahi.

### Brute force

Saare mumkin end points rakho. Unki ginti har letter ke saath dugni ho sakti hai.

### Optimal

Ek tay direction me sabse door sum har letter ke hull ka sabse door corner leta hai. Direction ghoomne par ek baar me ek letter apne agle corner par jaata hai, theek tab jab direction us hull edge ke right angle par ho. To har hull banao, sabse left corners ke sum se shuru karo, saare hulls ke saare edges angle se sort karo aur ek ek jodo. Is walk ka har point ek asli choice hai, aur walk sums ke har corner se guzarti hai.

## Code likho

Input padho, `farthestSquare` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:farthest-end-of-the-courier-run]]

Time complexity O(N log N), N is the total number of moves hai aur extra space O(N) hai.

Aam galti: ek ek move wo chunna jo abhi achha dikhe. Shuru ki choice galat taraf ja sakti hai.

**Kai point sets jodne ke liye unke hulls ke edges ko angle se merge karo.**
