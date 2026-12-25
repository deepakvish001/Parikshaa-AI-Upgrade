## Samasya

**Batao ki design ki har slant line par sirf ek hi rang hai ya nahi.**

```text
Input     Output
3 4       YES
7 2 5 9
4 7 2 5
8 4 7 2
```

Top row ke neeche aur left column ke right wala har cell apne upar-left wale cell ke barabar hai. To koi line rang nahi badalti, aur jawab YES hai.

## Samasya samjho

- Ek slant line un cells ka set hai jinka row number minus column number same hai.
- Top row aur left column se lines shuru hoti hain, to unhe kisi se milana nahi hota.
- Ek row ya ek column wala design hamesha striped hai.

> **Note:** Do alag lines ka rang same ho sakta hai. Bas ek line ke andar rang nahi badalna chahiye.

## Hal tak pahuncho

### Example 1: ek lamba patla design

3 rows aur 2 columns lo: 6 1, phir 2 6, phir 9 3. Row 1 me 6 ko upar-left wale 6 se milaya, match hai. Row 2 me 3 ko 2 se milaya, dono alag hain. Jawab NO hai.

**Kyun ye example?** Galat cell us line par hai jo left column se shuru hoti hai, aur use bhoolna aasaan hai.

### Brute force

Har line ke rang uske apne set me daalo aur dekho ki har set ka size 1 ho. Time linear hai, par ye poora grid dobara store karta hai.

### Optimal

Line ka rang ek tabhi hai jab us par har padosi jodi barabar ho. To har cell ko upar-left padosi se milao. Nayi row padho, upar wali row se jaancho, phir purani row bhool jao. Pehle mismatch par ruk jao.

## Code likho

Input padho, `isStriped` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-slanting-stripes-loom-run]]

Time complexity O(r · c) hai aur extra space O(c) hai.

Aam galti: sirf top row se shuru hone wali lines jaanchna, ya line ke sirf do siron ko milana.

**Poori diagonal ki property aksar ek ek padosi jodi dekhkar jaanchi ja sakti hai.**
