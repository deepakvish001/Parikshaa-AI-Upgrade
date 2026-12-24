## Samasya

**Rotation sheet ke loop par pade airports gino, aur loops bhi gino.**

```text
Input       Output
5           3 1
2 3 1 1 4
```

1 se chala crew 1, 2, 3 udta hai aur wapas 1 par aata hai. 5 se chala crew 4, phir 1 jata hai aur usi loop me reh jata hai, 5 dobara nahi aata.

## Samasya samjho

- Har airport ka theek ek agla airport hai.
- Airport se khud tak ki flight size 1 ka loop hai.
- Jo airports sirf loop me le jaate hain, wo home airports nahi hain.

> **Note:** Har crew kisi loop me pahunchta hai, isliye kam se kam ek loop hamesha hota hai.

## Hal tak pahuncho

### Example 1: ek tail aur ek chhota loop

4 airports lo jinke agle airports 2, 3, 2, 1 hain. Airport 4 par koi flight nahi utarti, use hatao. Ab airport 1 par bhi koi nahi, use bhi hatao. Airports 2 aur 3 par abhi ek ek flight utarti hai. Yahi 2 home airports hain, 1 loop me.

**Kyun ye example?** Airport 4 hatane se airport 1 hatane layak ho jata hai. Isse dikhta hai ki hatana jaari rakhna padta hai.

### Brute force

Har airport se n flights tak chalo aur dekho ki wapas aaye ya nahi. 100000 airports ki lambi chain me ye karib 10 billion steps hain.

### Optimal

Home airport par kisi home airport se, ya khud se, flight utarti hai. Bina landing wala airport home nahi ho sakta. Use hatao, uske agle airport ka landing count ghatao, aur stack se ye dohrao. Jab aur kuch na hate, to har bache airport par theek ek bachi hui flight utarti hai, yani baaki sab alag alag loops hain. Har loop ko chalo, airports mark karo, aur har walk par ek loop gino.

## Code likho

Input padho, `returnLoops` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:crew-rotation-airports-that-re-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: har landing wale airport ko home airport maan lena. Tail ke beech wale airport par flight utarti hai, par koi crew wahan wapas nahi aata.

**In-degree zero chheelte jao jab tak sirf cycles na bachein.**
