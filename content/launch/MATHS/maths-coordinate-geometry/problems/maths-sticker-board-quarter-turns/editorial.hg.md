## Samasya

**Kitne stickers lagane honge ki quarter turn se kuch na badle, ye nikaalo.**

```text
Input   Output
4 1 1   5
3 1
1 3
1 1
2 2
```

Keel se naapne par, ek parivaar ke do points ke do saathi gayab hain, keel apne aap poori hai aur (1, 1) ke teen gayab hain: kul 5.

## Samasya samjho

- Ghumane se sirf jagah badalti hai; stickers ke naam nahi hote.
- Keel par laga sticker kabhi nahi hilta.
- Left ya right ghumao, maang wahi set hai, kyunki teen left turns ek right turn hain.

> **Note:** Naye lagaye stickers ki ghumi hui images bhi honi chahiye, sirf purano ki nahi.

## Hal tak pahuncho

### Example 1: ek akela sticker

Keel (0, 0) aur sticker (3, 1) par. Ek turn se (-1, 3), phir (-3, -1), phir (1, -3), phir wapas (3, 1). To 3 stickers kam hain.

**Kyun ye example?** Isse chaar ka poora parivaar dikhta hai.

### Brute force

List rakho, har point ghumao aur jo gayab ho use jodo. Har baar list me dhoondhna quadratic hai.

### Optimal

Keel se point `(dx, dy)` hai. Anticlockwise quarter turn `(-dy, dx)` deta hai: east direction (1, 0) north (0, 1) par jaata hai aur north west par. Chaar turns se wapas start, to points 4 ke parivaaron me bant-te hain, aur keel akeli hai. Aakhri set me har sticker ka poora parivaar hona zaroori hai, aur itna kaafi hai, kyunki turn points ko parivaar ke andar hi ghumata hai. To jawab chhue gaye parivaaron ka size minus n hai. Hash set se ek pass me ho jaata hai.

## Code likho

Input padho, `stickersNeeded` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-sticker-board-quarter-tu-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sirf ek ghumi copy jodna, ya keel ki jagah (0, 0) ke chaaron taraf ghumana.

**Centre ko zero par lao, (-y, x) se ghumao, poore parivaar gino.**
