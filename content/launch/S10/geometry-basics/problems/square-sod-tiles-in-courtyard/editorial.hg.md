## Samasya

**Convex polygon ke poora andar aane wale unit grid chaukor gino.**

```text
Input   Output
3       6
0 0
4 0
0 4
```

Legs 4 wale triangle me x = 0, 1, 2, 3 se shuru pattiyon me 3, 2, 1 aur 0 chaukor aate hain, yaani 6.

## Samasya samjho

- Chaukor kabhi grid line nahi kaatta.
- Uske chaaron corners andar ya border par hone chahiye.
- Convex baag me chaaron corners hon to poora chaukor andar hota hai.

> **Note:** Ek patti me fit hone wale chaukor ek lagataar block banate hain, kyunki baag convex hai.

## Hal tak pahuncho

### Example 1: tirchhi side

Neeche ka border `(0, 0)` se `(2, 1)` tak hai aur chhat y = 3 par. x = 0, 1, 2 par farsh 0, 1, 1 hain, kyunki 0.5 upar round hota hai. Pehli patti farsh 1 leti hai aur usme 2 chaukor. Doosri me bhi 2.

**Kyun ye example?** Patti ka farsh uske oonche kinaare se tay hota hai, baayein kinaare se nahi.

### Brute force

Bounding box ka har chaukor try karo aur corners ko saari sides se jaancho. Box me 4·10^10 chaukor ho sakte hain.

### Optimal

Corner list ko anticlockwise banao. Tab daayein jaane wali sides neeche ka border aur baayein jaane wali upar ka border hain. Side ke neeche har integer x par integer division se height nikaalo, neeche wale border par upar round aur upar wale par neeche. Convex neeche wala border patti ke kisi kinaare par sabse ooncha, aur upar wala kinaare par sabse neecha hota hai. Har patti me `max(0, min(roof) − max(floor))` jodo. Har x lagbhag do baar aata hai.

## Code likho

Input padho, `countSquares` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:square-sod-tiles-in-courtyard-run]]

Time complexity O(W + n), W is the width of the garden hai aur extra space O(W) hai.

Aam galti: C++ me negative numbers par `/` lagana. Wo zero ki taraf round karta hai, neeche nahi.

**Convex shape ko patti dar patti, sirf do kinaaron se gin sakte hain.**
